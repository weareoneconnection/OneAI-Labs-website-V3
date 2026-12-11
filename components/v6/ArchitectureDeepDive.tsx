import Link from "next/link";
import { ArrowUpRight, ArrowRight, ShieldCheck } from "lucide-react";
import { architecturePillars } from "@/data/v6-architecture";
import { localePath, type Locale } from "@/lib/i18n";

const labels = {
  en: {
    eyebrow: "RESPONSIBILITY MAP",
    heading: "Powerful together. Accountable by design.",
    intro: "Each layer owns a different kind of decision. Open a layer to inspect its responsibilities and navigate to the source product.",
    systems: "Systems / Interfaces",
    explore: "Explore layer",
    disclaimer: "A product role is not a production certification. OneMind's interface is under independent live-integration evaluation.",
    beyond: "What lies beyond the operating platform",
    beyondText: "Research systems remain separate from the seven established platform responsibilities.",
    beyondAction: "Explore research"
  },
  zh: {
    eyebrow: "职责架构",
    heading: "统一协作，明确边界。",
    intro: "每个系统层负责不同类型的决策。展开各层可查看职责与关联产品，深入信息不再堆叠在首页。",
    systems: "系统 / 接口",
    explore: "了解这一层",
    disclaimer: "系统角色不等于生产认证。OneMind 接口仍需通过独立的真实联调验收。",
    beyond: "运行平台之外，还有独立研究",
    beyondText: "研究型系统不应与七个既有平台职责混为一谈。",
    beyondAction: "查看研究"
  }
} as const;

export function ArchitectureDeepDive({ locale }: { locale: Locale }) {
  const t = labels[locale];
  return (
    <section className="site-shell-wide py-16 sm:py-24" aria-labelledby="architecture-roles-heading">
      <div className="flex max-w-3xl flex-col gap-4">
        <p className="v6-eyebrow">{t.eyebrow}</p>
        <h2 id="architecture-roles-heading" className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">{t.heading}</h2>
        <p className="text-base leading-8 text-slate-400">{t.intro}</p>
      </div>
      <div className="mt-10 border-y border-white/15">
        {architecturePillars.map((pillar, i) => (
          <details className="group border-b border-white/10 last:border-b-0" key={pillar.id} open={i === 1}>
            <summary className="flex cursor-pointer list-none items-center gap-5 py-7 outline-offset-4 marker:hidden sm:gap-8">
              <span className="font-mono-accent text-xs text-cyan-300/70">{pillar.number}</span>
              <strong className="min-w-0 flex-1 text-lg font-medium text-slate-100 sm:text-2xl">{pillar.name[locale]}</strong>
              <span className="hidden text-sm text-slate-500 md:block">{pillar.phrase[locale]}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-cyan-200 transition group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <div className="grid gap-6 pb-9 pl-9 sm:grid-cols-[1.2fr_.8fr] sm:pl-14">
              <div>
                <p className="max-w-3xl text-sm leading-8 text-slate-300">{pillar.explanation[locale]}</p>
                <Link href={localePath(locale,pillar.detailHref)} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white">{t.explore}<ArrowUpRight size={16} aria-hidden="true" /></Link>
              </div>
              <div className="border-l border-white/10 pl-5">
                <p className="font-mono-accent text-[10px] uppercase tracking-widest text-slate-500">{t.systems}</p>
                {pillar.systems.map((name) => <p key={name} className="mt-3 text-sm text-slate-300">{name}</p>)}
              </div>
            </div>
          </details>
        ))}
      </div>
      <p className="mt-6 flex max-w-3xl items-start gap-3 text-xs leading-6 text-slate-500"><ShieldCheck size={17} className="mt-0.5 shrink-0" aria-hidden="true"/>{t.disclaimer}</p>
      <div className="mt-16 flex flex-col justify-between gap-5 rounded-md border border-cyan-300/15 bg-cyan-300/[0.035] p-7 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-xl font-medium">{t.beyond}</h3>
          <p className="mt-2 max-w-xl text-sm leading-7 text-slate-400">{t.beyondText}</p>
        </div>
        <Link href={localePath(locale,"/research")} className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white">{t.beyondAction}<ArrowRight size={17} aria-hidden="true"/></Link>
      </div>
    </section>
  );
}
