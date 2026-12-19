import { BreadcrumbData } from "@/components/v10/Marks";
import { VisionPaper } from "@/components/vision/VisionPaper";
import { site } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { CURRENT, editionMeta, editionPath, ogPath, pdfPath, type EditionId } from "@/lib/vision/load";

export type EditionCopy = Record<Locale, { title: string; description: string }>;

export function editionMetadata(locale: Locale, id: EditionId, copy: EditionCopy) {
  const edition = editionMeta(id), base = pageMetadata(locale, editionPath(id), copy);
  const image = { url: `${site.url}${ogPath(locale, id)}`, width: 1200, height: 630, alt: `${edition[locale].title} · ${edition[locale].subtitle}` };
  return { ...base, openGraph: { ...base.openGraph, type: "article" as const, publishedTime: edition.date, images: [image] }, twitter: { ...base.twitter, images: [image.url] } };
}

export function EditionPage({ locale, id, copy }: { locale: Locale; id: EditionId; copy: EditionCopy }) {
  const edition = editionMeta(id), paper = edition[locale];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Report",
    headline: `${paper.title}: ${paper.subtitle}`,
    description: copy[locale].description,
    inLanguage: locale === "zh" ? "zh-CN" : "en",
    version: edition.version,
    datePublished: edition.date,
    url: `${site.url}${localePath(locale, editionPath(id))}`,
    publisher: { "@type": "Organization", name: site.name, legalName: site.legalName, url: site.url },
    encoding: { "@type": "MediaObject", encodingFormat: "application/pdf", contentUrl: `${site.url}${pdfPath(locale, id)}` }
  };
  const root = { name: locale === "zh" ? "愿景白皮书" : "Vision White Paper", path: "/vision" };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <BreadcrumbData locale={locale} trail={id === CURRENT ? [root] : [root, { name: copy[locale].title, path: editionPath(id) }]} />
    <VisionPaper locale={locale} edition={id} />
  </>;
}
