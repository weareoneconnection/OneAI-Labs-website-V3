import { PageHero } from "@/components/sections/PageHero";
import { AgentOSSection } from "@/components/sections/AgentOSSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { localePath } from "@/lib/i18n";
import { pageMetadata, type PageParams } from "@/lib/seo";

const meta = {
  en: {
    title: "AI Agent Orchestration: Approval, Execution and Verification",
    description: "How TheOne, OneMission, OneClaw and OneField divide the work of an AI agent: who decides, who acts, what is remembered and who checks the result."
  },
  zh: {
    title: "AI 智能体编排：审批、执行与验证",
    description: "了解 TheOne、OneMission、OneClaw 与 OneField 如何分担智能体的工作：由谁决定、由谁执行、记住什么，以及由谁检查结果。"
  }
};

const hero = {
  en: {
    eyebrow: "OneAI Agent Systems",
    title: "Governed agents that can finish real work.",
    description: "TheOne governs the goal, OneMission preserves the work, OneClaw performs approved actions and OneField keeps the verified shared reality.",
    ctaLabel: "Explore Agent Systems"
  },
  zh: {
    eyebrow: "OneAI Agent Systems",
    title: "能够完成真实工作的受治理 Agent。",
    description: "TheOne 治理目标，OneMission 保存工作，OneClaw 执行获准动作，OneField 留下经过验证的共享现实。",
    ctaLabel: "了解 Agent 系统"
  }
} as const;

export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/agent-os", meta);
}

export default async function AgentOSPage({ params }: PageParams) {
  const { locale } = await params;
  const t = hero[locale];

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} description={t.description} ctaHref={localePath(locale, "/contact")} ctaLabel={t.ctaLabel} />
      <AgentOSSection locale={locale} />
      <FinalCTASection locale={locale} />
    </>
  );
}
