import { ProductsEditorial } from "@/components/v7/EditorialPages";
import { pageMetadata, type PageParams } from "@/lib/seo";
export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/products", {
    en: { title: "AI Products: Agents, Video, Construction and Security", description: "Explore TheOne, OneAI Bot, OneAI Trading OS, OneVideo, OneAI Construction and OneHack. AI Recycle OS is an R&D project." },
    zh: { title: "AI 产品：智能体、影视、建筑与安全", description: "探索 TheOne、OneAI Bot、OneAI Trading OS、OneVideo、OneAI Construction 与 OneHack。AI Recycle OS 属于研发项目。" }
  });
}
export default async function ProductsPage({ params }: PageParams) {
  const { locale } = await params;
  return <ProductsEditorial locale={locale} />;
}
