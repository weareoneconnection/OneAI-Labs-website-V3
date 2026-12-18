import { BreadcrumbData } from "@/components/v10/Marks";
import { VisionPaper } from "@/components/vision/VisionPaper";
import { site } from "@/lib/constants";
import { localePath } from "@/lib/i18n";
import { pageMetadata, type PageParams } from "@/lib/seo";
import { edition, pdfPath } from "@/lib/vision/load";

const meta = {
  en: { title: "Vision White Paper", description: "OneAI Labs Ω: what intelligence is, how it can be built and verified, and where the evidence stops. Version 3.0, readable online and as a PDF." },
  zh: { title: "愿景白皮书", description: "OneAI Labs Ω：智能是什么，如何建造与验证，以及证据止于何处。3.0 版，可在线阅读，也可下载 PDF。" }
};

export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  const base = pageMetadata(locale, "/vision", meta);
  const image = { url: `${site.url}/vision/og-${locale}.png`, width: 1200, height: 630, alt: `${edition[locale].title} · ${edition[locale].subtitle}` };
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article" as const, publishedTime: edition.date, images: [image] },
    twitter: { ...base.twitter, images: [image.url] }
  };
}

export default async function VisionPage({ params }: PageParams) {
  const { locale } = await params;
  const paper = edition[locale];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Report",
    headline: `${paper.title}: ${paper.subtitle}`,
    description: meta[locale].description,
    inLanguage: locale === "zh" ? "zh-CN" : "en",
    version: edition.version,
    datePublished: edition.date,
    url: `${site.url}${localePath(locale, "/vision")}`,
    publisher: { "@type": "Organization", name: site.name, legalName: site.legalName, url: site.url },
    encoding: { "@type": "MediaObject", encodingFormat: "application/pdf", contentUrl: `${site.url}${pdfPath(locale)}` }
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <BreadcrumbData locale={locale} trail={[{ name: meta[locale].title, path: "/vision" }]} />
    <VisionPaper locale={locale} />
  </>;
}
