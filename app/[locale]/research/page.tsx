import { ResearchEditorial } from "@/components/v7/EditorialPages";
import { BreadcrumbData } from "@/components/v10/Marks";
import { pageMetadata, type PageParams } from "@/lib/seo";
export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/research", {
    en: { title: "AI Research: Inference, Reasoning and Optimization", description: "OneAI Labs research on LLM inference, multi-model reasoning, optimization, security and digital humans, with the maturity and open question of each project." },
    zh: { title: "AI 研究：推理、认知与优化", description: "OneAI Labs 在大模型推理、多模型认知、优化、安全与数字人方面的研究，并写明每个项目的成熟度与待解问题。" }
  });
}
export default async function ResearchPage({ params }: PageParams) {
  const { locale } = await params;
  return <><BreadcrumbData locale={locale} trail={[{ name: locale === "zh" ? "研究" : "Research", path: "/research" }]} /><ResearchEditorial locale={locale} /></>;
}
