import { useEffect } from "react";
import { useLocation } from "wouter";
import { getMeta, SITE } from "@/lib/meta";
import { cleanPath } from "@/routes";
import { homeMeta } from "@/lib/homeMeta";

function setTag(selector: string, create: () => HTMLElement, attribute: string, value: string) {
  let element = document.head.querySelector<HTMLElement>(selector);
  if (!element) {
    element = create();
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

/** Keeps the title, description and canonical address right while moving between pages. */
export function PageMeta() {
  const [location] = useLocation();

  useEffect(() => {
    // Shared links keep their original preview text.
    if (location === "/tools/view" || window.location.search) return;

    const meta = getMeta(cleanPath(location));
    document.title = meta.title ?? homeMeta.title;
    setTag('meta[name="description"]', () => Object.assign(document.createElement("meta"), { name: "description" }),
      "content", meta.description ?? homeMeta.description);
    setTag('link[rel="canonical"]', () => Object.assign(document.createElement("link"), { rel: "canonical" }),
      "href", meta.index ? meta.canonical : `${SITE}/`);
    setTag('meta[name="robots"]', () => Object.assign(document.createElement("meta"), { name: "robots" }),
      "content", meta.index ? "index, follow, max-image-preview:large" : "noindex");
  }, [location]);

  return null;
}
