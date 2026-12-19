import type { MetadataRoute } from "next";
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

// Only stamp routes whose source copy was actually reviewed and changed.
// Never pretend every historical page was refreshed in the current release.
const V10_ROUTES = new Set(["/", "/platform", "/research", "/research/oneyi", "/research/embodied-intelligence", "/research/evidence", "/ecosystem", "/forge", "/ai-recycle", "/video", "/industries", "/products", "/vision", "/vision/v3", "/contact", "/company"]);
const UPDATED_ROUTES = new Set(["/field", "/theone"]);
const V10_DATE = new Date("2026-12-19T00:00:00.000Z");
const V6_COPY_DATE = new Date("2026-12-12T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((route) =>
    locales.map((locale) => ({
      url: `${site.url}${localePath(locale, route) === "/" ? "" : localePath(locale, route)}`,
      ...(UPDATED_ROUTES.has(route) ? { lastModified: V6_COPY_DATE } : {}),
      ...(V10_ROUTES.has(route) ? { lastModified: V10_DATE } : {}),
      changeFrequency: "weekly" as const,
      priority: route === "/" ? 1 : 0.7,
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
