import Link from "next/link";
import { ArrowDownRight, ArrowRight, Globe2 } from "lucide-react";
import { ArchitectureExplorer } from "@/components/v6/ArchitectureExplorer";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { site } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";

const content = {
  en: {
    intro: "ONEAI LABS / INTELLIGENCE INFRASTRUCTURE",
    headlineFirst: "Intelligence.",
    headlineSecond: "Built for reality.",
    tagline: "Models are a beginning. Reliable outcomes are the standard.",
    description: "OneAI Labs engineers the systems that connect model intelligence to governed decisions, durable execution, trusted memory and verifiable work.",
    architecture: "Explore the architecture",
    product: "Experience TheOne",
    discover: "Explore the ecosystem",
    company: "Company · Malaysia"
  },
  zh: {
    intro: "ONEAI LABS / 智能基础设施",
    headlineFirst: "构建智能。",
    headlineSecond: "让工作发生。",
    tagline: "模型是起点，可信结果才是标准。",
    description: "OneAI Labs 构建连接模型智能、受治理决策、持久执行、可信记忆与可验证工作的系统基础设施。",
    architecture: "探索核心架构",
    product: "体验 TheOne",
    discover: "探索产品生态",
    company: "公司 · 马来西亚"
  }
} as const;

export function FlagshipHero({ locale }: { locale: Locale }) {
  const t = content[locale];
  return (
    <section className="v6-hero" aria-labelledby="oneai-v6-heading">
      <div className="v6-hero-aura" aria-hidden="true" />
      <div className="site-shell-wide v6-hero-layout">
        <div className="v6-hero-copy">
          <p className="v6-hero-eyebrow"><span className="v6-hero-dash" aria-hidden="true" />{t.intro}</p>
          <h1 id="oneai-v6-heading" className={"v6-hero-title " + (locale === "zh" ? "is-zh" : "")}>
            <span>{t.headlineFirst}</span>
            <strong>{t.headlineSecond}</strong>
          </h1>
          <p className="v6-hero-tagline">{t.tagline}</p>
          <p className="v6-hero-desc">{t.description}</p>
          <div className="v6-hero-actions">
            <TrackedLink
              href={localePath(locale, "/platform")}
              event="cta_click"
              eventParams={{ source: "v6_hero_architecture", locale }}
              className="v6-primary-action"
            >{t.architecture}<ArrowRight size={17} aria-hidden="true"/></TrackedLink>
            <TrackedLink
              href={site.theOneWebsiteUrl}
              event="cta_click"
              eventParams={{ source: "v6_hero_theone", locale }}
              className="v6-secondary-action"
            >{t.product}<ArrowDownRight size={17} aria-hidden="true"/></TrackedLink>
          </div>
          <div className="v6-hero-lowline">
            <span><Globe2 size={15} aria-hidden="true" />{t.company}</span>
            <Link href={localePath(locale, "/products")}>{t.discover}<ArrowRight size={15} aria-hidden="true"/></Link>
          </div>
        </div>
        <div className="v6-hero-visual">
          <ArchitectureExplorer locale={locale}/>
        </div>
      </div>
    </section>
  );
}
