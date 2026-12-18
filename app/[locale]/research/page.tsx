import { ResearchEditorial } from "@/components/v7/EditorialPages";
import { BreadcrumbData } from "@/components/v10/Marks";
import { pageMetadata, type PageParams } from "@/lib/seo";
export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/research", {
    en: { title: "Research · OneAI Labs", description: "Research frontiers in cognition, AI compute and specialized intelligent systems with explicit validation boundaries." },
    zh: { title: "研究前沿 · OneAI Labs", description: "探索认知系统、AI 计算与专业智能研究，以及尚待验证的关键边界。" }
  });
}
export default async function ResearchPage({ params }: PageParams) {
  const { locale } = await params;
  return <><BreadcrumbData locale={locale} trail={[{ name: locale === "zh" ? "研究" : "Research", path: "/research" }]} /><ResearchEditorial locale={locale} /></>;
}
