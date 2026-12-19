import type { Metadata } from "next";
import { site } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";

type LocalizedMeta = {
  title: string;
  description: string;
};

export function pageMetadata(
  locale: Locale,
  path: string,
  meta: Record<Locale, LocalizedMeta>
): Metadata {
  // The layout adds the company name, so a title that already ends with it would repeat it.
  const title = meta[locale].title.replace(/\s*[·|]\s*OneAI Labs$/, "");
  const { description } = meta[locale];
  const canonical = localePath(locale, path);
  const socialImage = `${site.url}/opengraph-image`;

  return {
    title,
    description,
    metadataBase: new URL(site.url),
    alternates: {
      canonical,
      languages: {
        en: localePath("en", path),
        "zh-CN": localePath("zh", path),
        "x-default": localePath("en", path)
      },
      types: { "application/rss+xml": localePath(locale, "/feed.xml") }
    },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: `${site.url}${canonical}`,
      siteName: site.name,
      type: "website",
      images: [{ url: socialImage, width: 1200, height: 630, alt: site.name }]
    },
    twitter: {
      site: "@WAOConnectOne",
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [socialImage]
    }
  };
}

export type PageParams = { params: Promise<{ locale: Locale }> };
