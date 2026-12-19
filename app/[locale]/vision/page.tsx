import { EditionPage, editionMetadata } from "@/components/vision/edition-page";
import type { PageParams } from "@/lib/seo";

const copy = {
  en: { title: "Vision White Paper", description: "OneAI Labs Ω: can intelligence help create intelligence? A research programme with five hypotheses, and where the evidence stops. Version 4.0, online and as a PDF." },
  zh: { title: "愿景白皮书", description: "OneAI Labs Ω：智能能否参与创造智能？一项包含五个假设的研究纲领，以及证据止于何处。4.0 版，可在线阅读，也可下载 PDF。" }
};

export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return editionMetadata(locale, "v4", copy);
}

export default async function VisionPage({ params }: PageParams) {
  const { locale } = await params;
  return <EditionPage locale={locale} id="v4" copy={copy} />;
}
