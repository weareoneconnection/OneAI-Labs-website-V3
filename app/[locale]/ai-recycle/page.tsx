import { ProductDossier } from "@/components/products/ProductDossier";
import { pageMetadata, type PageParams } from "@/lib/seo";

export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/ai-recycle", {
    en: { title: "AI Recycle OS — Digital Asset Regeneration | OneAI Labs", description: "How AI Recycle OS takes software and models apart, recombines useful parts, tests them in isolation and records their origin. In research and development." },
    zh: { title: "AI Recycle OS — 数字资产再生平台 | OneAI Labs", description: "了解 AI Recycle OS 如何拆解软件与模型、重组有用的部分、在隔离环境中测试，并记录来历。目前处于研发阶段。" }
  });
}

export default async function AIRecyclePage({ params }: PageParams) {
  const { locale } = await params;
  return <ProductDossier id="ai-recycle" locale={locale} />;
}
