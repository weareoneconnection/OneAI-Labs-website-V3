import { TechnologyEditorial } from "@/components/v7/EditorialPages";
import { BreadcrumbData } from "@/components/v10/Marks";
import { pageMetadata, type PageParams } from "@/lib/seo";
export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/platform", {
    en: { title: "Technology · OneAI Labs", description: "Explore the OneAI Labs technology architecture, system responsibilities, governance and evidence boundaries." },
    zh: { title: "技术架构 · OneAI Labs", description: "探索 OneAI Labs 技术架构、系统职责、治理与证据边界。" }
  });
}
export default async function PlatformPage({ params }: PageParams) {
  const { locale } = await params;
  return <><BreadcrumbData locale={locale} trail={[{ name: locale === "zh" ? "技术架构" : "Architecture", path: "/platform" }]} /><TechnologyEditorial locale={locale} /></>;
}
