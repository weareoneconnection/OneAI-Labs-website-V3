import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ArchitectureDeepDive } from "@/components/v6/ArchitectureDeepDive";
import { PlatformStackSection } from "@/components/sections/PlatformStackSection";
import { localePath } from "@/lib/i18n";
import { pageMetadata, type PageParams } from "@/lib/seo";

const content = {
  en: {
    hero: {
      eyebrow: "Platform / Architecture",
      title: "One architecture. Clear lines of responsibility.",
      description: "Intelligence, governance, durable work and evidence are distinct by design. Explore the actual platform responsibilities and the boundary between operational systems and adjacent research."
    },
    evidence: "See the evidence model",
    products: "Browse products"
  },
  zh: {
    hero: {
      eyebrow: "平台 / 核心架构",
      title: "一个平台，各司其职。",
      description: "智能、治理、持久任务与证据保持清晰边界。探索平台实际的系统职责，以及运行系统与相邻研究项目之间的差异。"
    },
    evidence: "查看证据模型",
    products: "查看产品"
  }
} as const;

export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/platform", {
    en: { title: "Architecture · OneAI Labs", description: "Explore the responsibility boundaries of the OneAI Labs intelligence, governance, execution and verification architecture." },
    zh: { title: "核心架构 · OneAI Labs", description: "探索 OneAI Labs 智能、治理、持久执行与可信验证的架构及其职责边界。" }
  });
}

export default async function PlatformPage({ params }: PageParams) {
  const { locale } = await params;
  const t = content[locale];
  return (
    <>
      <PageHero {...t.hero} ctaHref={localePath(locale,"/products")} ctaLabel={t.products} />
      <ArchitectureDeepDive locale={locale}/>
      <PlatformStackSection locale={locale}/>
      <div className="site-shell-wide flex flex-wrap gap-7 border-t border-white/10 py-12">
        <Link href={localePath(locale,"/products")} className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white">{t.products}<ArrowUpRight size={17} aria-hidden="true"/></Link>
        <Link href={localePath(locale,"/evidence")} className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white">{t.evidence}<ArrowUpRight size={17} aria-hidden="true"/></Link>
      </div>
    </>
  );
}
