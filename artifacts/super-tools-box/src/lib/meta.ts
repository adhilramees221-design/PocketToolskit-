import { toolsData } from "@/data/tools";
import { guideList } from "@/data/guideList";

export const SITE = "https://www.pockettoolskit.com";

export interface Meta {
  /** Missing on the home page, which keeps the title and description in index.html. */
  title?: string;
  description?: string;
  canonical: string;
  index: boolean;
}

const PAGES: Record<string, [title: string, description: string]> = {
  "/tools": ["All Tools by Category", "Browse every Pocket Tools Kit tool by category: media, documents, calculators, security and utilities."],
  "/guides": ["Guides", "Short, practical guides on photos, PDF files, EMI, GST, UPI QR codes, passwords and sharing ID copies safely."],
  "/about": ["About Us", "Pocket Tools Kit is a free collection of secure, browser-based tools for daily use."],
  "/contact": ["Contact Us", "Send questions, feedback or tool suggestions to Pocket Tools Kit."],
  "/privacy": ["Privacy Policy", "How Pocket Tools Kit handles data, cookies, analytics and advertising."],
  "/terms": ["Terms of Use", "The terms for using Pocket Tools Kit."],
  "/disclaimer": ["Disclaimer", "Limits of the results and information provided by Pocket Tools Kit."],
};

export function getMeta(path: string): Meta {
  const canonical = SITE + path;
  if (path === "/") return { canonical, index: true };

  const tool = toolsData.find((item) => path === `/tools/${item.id}`);
  const guide = guideList.find((item) => path === `/guides/${item.slug}`);
  const page = tool
    ? [tool.title.en, tool.description.en]
    : guide
      ? [guide.title, guide.description]
      : PAGES[path];

  if (!page) return { title: "Page not found | Pocket Tools Kit", description: "", canonical, index: false };
  return { title: `${page[0]} | Pocket Tools Kit`, description: page[1], canonical, index: true };
}
