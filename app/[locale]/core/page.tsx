import { SystemRecord } from "@/components/omega/SystemRecord";
import { PlainAnswers } from "@/components/insights/PlainAnswers";
import { PageHero } from "@/components/sections/PageHero";
import { OneAICoreSection } from "@/components/sections/OneAICoreSection";
import { CoreArchitectureSection } from "@/components/sections/CoreArchitectureSection";
import { DeveloperSection } from "@/components/sections/DeveloperSection";
import { SecuritySection } from "@/components/sections/SecuritySection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { site } from "@/lib/constants";
import { pageMetadata, type PageParams } from "@/lib/seo";

const meta = {
  en: {
    title: "OneAI Core: LLM API Gateway with Routing and Cost Control",
    description: "Reach several AI models through one API. OneAI Core handles access, routing, usage records and cost limits for products built on language models."
  },
  zh: {
    title: "OneAI Core：带路由与成本控制的大模型 API 网关",
    description: "通过一个 API 使用多个 AI 模型。OneAI Core 为基于语言模型的产品管理接入、路由、用量记录与成本上限。"
  }
};

const hero = {
  en: {
    eyebrow: "OneAI Core",
    title: "Commercial AI Operating Layer",
    description: "Turn model APIs into paid, governed and measurable AI products with gateway access, task intelligence, routing policy, cost controls, usage tracking and a commercial console.",
    ctaLabel: "Open OneAI Core"
  },
  zh: {
    eyebrow: "OneAI Core",
    title: "商业化 AI 运营层",
    description: "把模型 API 变成可收费、可治理、可度量的 AI 产品：网关访问、任务智能、路由策略、成本控制、用量追踪和商业控制台。",
    ctaLabel: "打开 OneAI Core"
  }
} as const;

export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/core", meta);
}

export default async function CorePage({ params }: PageParams) {
  const { locale } = await params;
  const t = hero[locale];

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} description={t.description} ctaHref={site.appUrl} ctaLabel={t.ctaLabel} />
      <PlainAnswers id="oneai-core" locale={locale} />
      <OneAICoreSection locale={locale} />
      <CoreArchitectureSection locale={locale} />
      <DeveloperSection locale={locale} />
      <SecuritySection locale={locale} />
      <SystemRecord id="oneai-core" locale={locale} /><FinalCTASection locale={locale} />
    </>
  );
}
