import { EditionPage, editionMetadata } from "@/components/vision/edition-page";
import type { PageParams } from "@/lib/seo";

const copy = {
  en: { title: "Vision White Paper, Version 3.0", description: "The first public edition of the OneAI Labs Ω white paper, published on 18 December 2026 and kept unchanged. Version 4.0 is the current edition." },
  zh: { title: "愿景白皮书 3.0 版", description: "OneAI Labs Ω 白皮书的首个公开版本，2026 年 12 月 18 日发布，原样保留。当前版本为 4.0 版。" }
};

export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return editionMetadata(locale, "v3", copy);
}

export default async function VisionPage({ params }: PageParams) {
  const { locale } = await params;
  return <EditionPage locale={locale} id="v3" copy={copy} />;
}
