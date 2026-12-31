import { lazy, type ComponentType } from "react";
import { guideList } from "@/data/guideList";

/** Address of every page and the file in src/pages that draws it. */
export const pageFiles: Record<string, string> = {
  "/": "Home",
  "/tools": "Tools",
  "/guides": "Guides",
  ...Object.fromEntries(guideList.map((guide) => [`/guides/${guide.slug}`, "Guide"])),
  "/about": "About",
  "/contact": "Contact",
  "/privacy": "Privacy",
  "/terms": "Terms",
  "/disclaimer": "Disclaimer",
  "/tools/img-comp": "tools/ImageCompressor",
  "/tools/yt-thumb": "tools/YoutubeThumbnail",
  "/tools/pdf-conv": "tools/PdfConverter",
  "/tools/pass-gen": "tools/PasswordGenerator",
  "/tools/qr-code": "tools/QrGenerator",
  "/tools/unit-conv": "tools/UnitConverter",
  "/tools/fin-calc": "tools/EmiCalculator",
  "/tools/text-cnt": "tools/TextCounter",
  "/tools/age-calc": "tools/AgeCalculator",
  "/tools/wa-chat": "tools/WhatsAppChat",
  "/tools/fancy-font": "tools/FancyFont",
  "/tools/tts": "tools/TextToSpeech",
  "/tools/gst-calc": "tools/GstCalculator",
  "/tools/pdf-merge": "tools/PdfMerger",
  "/tools/id-mask": "tools/IdMasker",
  "/tools/upi-qr": "tools/UpiQrGenerator",
  "/tools/invoice": "tools/InvoiceGenerator",
  "/tools/fl-rate": "tools/FreelanceRateCalc",
  "/tools/img-conv": "tools/ImageConverter",
  "/tools/data-est": "tools/DataEstimator",
  "/tools/pct-calc": "tools/PercentageCalc",
  "/tools/quick-note": "tools/QuickNotes",
  "/tools/date-diff": "tools/DateDiffCalc",
  "/tools/bio-link": "tools/BioLinkGenerator",
  "/tools/food-spin": "tools/FoodSpinner",
  "/tools/bill-wheel": "tools/BillWheel",
  "/tools/flag-score": "tools/FlagScore",
  "/tools/ott-calc": "tools/OttCalc",
  "/tools/hacker": "tools/HackerSim",
  "/tools/tap-speed": "tools/TapSpeedTest",
  // Opened from a shared link only, so it is left out of the sitemap.
  "/tools/view": "tools/HackerSim",
};

type PageModule = { default: ComponentType };

const modules = import.meta.glob<PageModule>("./pages/**/*.tsx");
const loaded = new Map<string, ComponentType>();
const lazyPages = new Map<string, ComponentType>();

const fileFor = (path: string) => `./pages/${pageFiles[path] ?? "not-found"}.tsx`;

/** "/about/" and "/about" are the same page. */
export const cleanPath = (path: string) => path.replace(/\/+$/, "") || "/";

/** Loads a page ahead of time so that its first render needs no loading state. */
export async function loadPage(path: string) {
  const file = fileFor(cleanPath(path));
  loaded.set(file, (await modules[file]()).default);
}

export function getPage(path: string): ComponentType {
  const file = fileFor(cleanPath(path));
  const ready = loaded.get(file);
  if (ready) return ready;
  let page = lazyPages.get(file);
  if (!page) {
    page = lazy(modules[file]);
    lazyPages.set(file, page);
  }
  return page;
}
