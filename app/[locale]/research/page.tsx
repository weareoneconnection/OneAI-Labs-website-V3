import Link from "next/link";
import { ArrowRight, Microscope, ShieldAlert } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { researchTracks } from "@/data/v6-architecture";
import { localePath } from "@/lib/i18n";
import { pageMetadata, type PageParams } from "@/lib/seo";

const content = {
  en: {
    hero: {
      eyebrow: "OneAI Labs / Research",
      title: "Explore what comes next.",
      description: "Cognition, new compute architectures and specialized intelligence. Research moves by evidence and evaluation, not by making unfinished systems sound production-ready."
    },
    heading: "Our research frontiers",
    intro: "The work below is intentionally separate from production product availability. Each track carries its current boundary.",
    stage: "Current status",
    boundary: "What is not yet proven",
    noteHeading: "From research to an approved capability",
    note: "Prototype → evaluation → security review → controlled integration → independently verified outcomes. An automated CI pass is one gate, not production proof.",
    cta: "See the operating architecture"
  },
  zh: {
    hero: {
      eyebrow: "OneAI Labs / 前沿研究",
      title: "探索智能的下一步。",
      description: "认知、未来计算架构与专业智能体研究。研究成果必须以证据和评测为基础，不把尚未成熟的系统包装成已上线能力。"
    },
    heading: "研究方向",
    intro: "以下研究与商业产品的可用性保持独立，每项研究明确标注当前的能力边界。",
    stage: "当前状态",
    boundary: "尚未证明的部分",
    noteHeading: "从研究到受控产品能力",
    note: "原型 → 评测 → 安全审查 → 受控集成 → 独立结果验证。通过 CI 是必要门禁之一，不等于完成生产验收。",
    cta: "了解平台架构"
  }
} as const;

export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/research", {
    en: { title: "Research · Cognition & Future Computing", description: "OneAI Labs research in trusted cognition, independent compute architecture and specialized AI systems—with clear readiness boundaries." },
    zh: { title: "研究 · 可信认知与未来计算", description: "OneAI Labs 在可信认知、独立计算架构与专业 AI 系统方面的研究方向和成熟度边界。" }
  });
}

export default async function ResearchPage({ params }: PageParams) {
  const { locale } = await params;
  const t = content[locale];
  return (
    <>
      <PageHero {...t.hero} ctaHref={localePath(locale,"/platform")} ctaLabel={t.cta}/>
      <section className="site-shell-wide py-16 sm:py-24">
        <div className="flex max-w-3xl flex-col gap-4">
          <p className="v6-eyebrow"><Microscope size={17} aria-hidden="true"/>{locale === "zh" ? "研究方向 / 01—03" : "RESEARCH FRONTIERS / 01—03"}</p>
          <h2 className="text-2xl font-medium tracking-tight sm:text-4xl">{t.heading}</h2>
          <p className="text-base leading-8 text-slate-400">{t.intro}</p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {researchTracks.map((track, index) => (
            <article key={track.title} className="flex min-h-[370px] flex-col rounded-md border border-white/10 bg-white/[0.025] p-7">
              <p className="font-mono-accent text-xs text-cyan-300/80">0{index+1} / RESEARCH</p>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{track.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{track.description[locale]}</p>
              <div className="mt-auto border-t border-white/10 pt-6">
                <p className="font-mono-accent text-[10px] uppercase tracking-widest text-cyan-300">{t.stage}</p>
                <p className="mt-2 text-sm text-slate-200">{track.stage[locale]}</p>
                <p className="mt-4 flex items-start gap-2 text-xs leading-6 text-slate-400"><ShieldAlert className="mt-1 shrink-0" size={15} aria-hidden="true"/><span><strong className="text-slate-300">{t.boundary}: </strong>{track.boundary[locale]}</span></p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-4 rounded-md border border-cyan-300/15 bg-cyan-300/[0.035] p-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl"><h3 className="text-xl font-medium">{t.noteHeading}</h3><p className="mt-2 text-sm leading-7 text-slate-400">{t.note}</p></div>
          <Link href={localePath(locale,"/platform")} className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white">{t.cta}<ArrowRight size={17} aria-hidden="true"/></Link>
        </div>
      </section>
    </>
  );
}
