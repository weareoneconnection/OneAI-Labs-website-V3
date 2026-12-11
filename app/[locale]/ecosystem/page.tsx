import { IntelligenceAtlas } from "@/components/v8/IntelligenceAtlas";
import { pageMetadata, type PageParams } from "@/lib/seo";

const copy = {
  en: { eyebrow:"ONEAI / ECOSYSTEM EXPLORER",title:"The Intelligence Atlas.",description:"Navigate OneAI Labs platforms, independent products and research frontiers. The interactive map groups systems by purpose without implying they are already technically integrated." },
  zh: { eyebrow:"ONEAI / 智能生态探索",title:"智能技术图谱。",description:"探索 OneAI Labs 的技术平台、独立产品与前沿研究。交互图谱按方向组织系统，但不会将同一生态中的系统错误标记为已经完成技术集成。" }
} as const;
export async function generateMetadata({ params }: PageParams) {
  const {locale}=await params;
  return pageMetadata(locale,"/ecosystem",{
    en:{title:"Intelligence Atlas · OneAI Labs",description:"Explore platforms, products and independent research with accurate maturity and verification boundaries."},
    zh:{title:"智能技术图谱 · OneAI Labs",description:"探索 OneAI Labs 平台、产品及独立研究，并了解各项目的成熟度和验证边界。"}
  });
}
export default async function EcosystemPage({params}:PageParams) {
  const {locale}=await params;const t=copy[locale];
  return <main className="v8-atlas-page">
    <header className="v8-atlas-page-hero">
      <p>{t.eyebrow}</p><h1>{t.title}</h1><p>{t.description}</p>
    </header>
    <section className="v8-atlas-page-content" aria-label={t.title}><IntelligenceAtlas locale={locale}/></section>
  </main>;
}
