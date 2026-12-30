import { useEffect } from "react";
import { useLocation } from "wouter";
import { toolsData } from "@/data/tools";

const SITE = "https://www.pockettoolskit.com";

const PAGES: Record<string, [title: string, description: string]> = {
  "/about": ["About Us", "What Pocket Tools Kit is and how its browser-based tools work."],
  "/contact": ["Contact Us", "Send questions, feedback or tool suggestions to Pocket Tools Kit."],
  "/privacy": ["Privacy Policy", "How Pocket Tools Kit handles data, cookies, analytics and advertising."],
  "/terms": ["Terms of Use", "The terms for using Pocket Tools Kit."],
  "/disclaimer": ["Disclaimer", "Limits of the results and information provided by Pocket Tools Kit."],
};

function setTag(selector: string, create: () => HTMLElement, attribute: string, value: string) {
  let element = document.head.querySelector<HTMLElement>(selector);
  if (!element) {
    element = create();
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

/** Gives every page its own title, description and canonical address. */
export function PageMeta() {
  const [location] = useLocation();

  useEffect(() => {
    // Shared prank and bio links keep their original preview text.
    if (location === "/tools/view" || window.location.search) return;

    const home = location === "/" || location === "/tools";
    const tool = toolsData.find((item) => location === `/tools/${item.id}`);
    const page = tool ? [tool.title.en, tool.description.en] : PAGES[location];
    // The home page keeps the title and description written in index.html.
    const initial = document.documentElement.dataset;
    initial.homeTitle ??= document.title;
    initial.homeDescription ??=
      document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";

    document.title = page ? `${page[0]} | Pocket Tools Kit` : initial.homeTitle;
    setTag('meta[name="description"]', () => Object.assign(document.createElement("meta"), { name: "description" }),
      "content", page ? page[1] : initial.homeDescription);
    setTag('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }),
      "href", SITE + (home ? "/" : location));
    setTag('meta[name="robots"]', () => Object.assign(document.createElement("meta"), { name: "robots" }),
      "content", home || page ? "index, follow, max-image-preview:large" : "noindex");
  }, [location]);

  return null;
}
