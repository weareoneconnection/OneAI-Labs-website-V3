import type { MetadataRoute } from "next";
import { articles } from "@/data/insights";
import { site } from "@/lib/constants";
import { localePath, locales } from "@/lib/i18n";

const routes = [
  "/",
  "/platform",
  "/research",
  "/research/onemind",
  "/research/onegpu",
  "/research/oneyi",
  "/research/onehack",
  "/research/embodied-intelligence",
  "/research/evidence",
  "/insights",
  "/ecosystem",
  "/core",
  "/forge",
  "/agent-os",
  "/oneclaw",
  "/theone",
  "/oneai-bot",
  "/studio",
  "/video",
  "/products",
  "/onehack",
  "/ai-recycle",
  "/evidence",
  "/trust",
  "/industries",
  "/solutions/agents",
  "/pilot",
  "/solutions/training",
  "/developers",
  "/pricing",
  "/company",
  "/vision",
  "/vision/v3",
  "/careers",
  "/contact",
  "/trading",
  "/construction",
  "/mission",
  "/field",
  "/privacy",
  "/terms"
];

// The day the content of each page last changed. Search engines ignore dates that are always "today",
// so move one only when that page's own copy changes.
const CHANGED = "2026-12-19";
const OLDER: Record<string, string> = {"/careers": "2026-09-28", "/privacy": "2026-09-28", "/terms": "2026-09-28", "/studio": "2026-09-28"};
const changed = (route: string) => new Date(`${OLDER[route] ?? CHANGED}T00:00:00.000Z`);

export default function sitemap(): MetadataRoute.Sitemap {
  const dates = new Map(articles.map((item) => [`/insights/${item.slug}`, new Date(`${item.updated ?? item.published}T00:00:00.000Z`)]));
  return [...routes, ...dates.keys()].flatMap((route) =>
    locales.map((locale) => ({
      url: `${site.url}${localePath(locale, route) === "/" ? "" : localePath(locale, route)}`,
      lastModified: dates.get(route) ?? changed(route),
      alternates: {
        languages: {
          en: `${site.url}${localePath("en", route) === "/" ? "" : localePath("en", route)}`,
          "zh-CN": `${site.url}${localePath("zh", route)}`,
          "x-default": `${site.url}${localePath("en", route) === "/" ? "" : localePath("en", route)}`
        }
      }
    }))
  );
}
