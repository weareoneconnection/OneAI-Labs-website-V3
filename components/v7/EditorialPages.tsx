import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getSystem, layers } from "@/data/strategy/registry";
import { researchEntries, productEntries } from "@/data/ecosystem";
import { ArchitectureStages } from "@/components/v10/StrategicArchitecture";
import { GenesisDirections } from "@/components/v10/Genesis";
import { localePath, type Locale } from "@/lib/i18n";
import { railFacts } from "@/lib/omega";

/** Where each layer of the architecture is explained further. */
const layerHref: Record<string, string> = { os: "/theone", engines: "/research", services: "/agent-os", industry: "/industries", trust: "/trust" };

const labels = {
  en: {
    tech: "TECHNOLOGY / SYSTEM DESIGN", techTitle: "A system of intelligence.\nBuilt with boundaries.", techIntro: "Models are only a beginning. We separate capability evaluation, cognitive coordination, task execution and independent proof so the architecture remains inspectable rather than magical.",
    across: "Every layer", techIndex: "THE FOUR LAYERS", techIndexIntro: "One operating system, six engines, the services that run on them and the industries they serve. Research interfaces are not presented as verified production integrations.",
    techPrinciple: "DESIGN PRINCIPLE", techQuote: "Power without accountability is not progress.", techNote: "A system boundary is an engineering commitment, not a production certification.",
    products: "Explore products", evidence: "Inspect evidence", reach: "Where technology meets reality.",
    research: "RESEARCH / FRONTIERS", researchTitle: "The next frontier\nis an open question.", researchIntro: "We publish directions, technical maturity and unanswered questions. A prototype is not a product; an automated test is not real-world validation.",
    researchIndex: "CURRENT INVESTIGATIONS", researchStatus: "Stage", researchBoundary: "Open question / boundary", researchProcess: "FROM QUESTION TO EVIDENCE",
    researchSteps: ["Hypothesis", "Prototype", "Evaluation", "Security review", "Controlled validation"],
    researchFoot: "Progress is measured by evidence, not version numbers.", architecture: "Technology architecture",
    product: "PRODUCTS / IN PRACTICE", productTitle: "Intelligence\nyou can explore.", productIntro: "Our products are different expressions of a common ambition. Explore their capabilities individually; availability, maturity and integrations vary by product.",
    productFeatured: "FEATURED EXPERIENCE", productExplore: "Explore the product", productMore: "MORE WAYS TO BUILD", productNote: "Each product's actual availability and integration status must be verified independently."
  },
  zh: {
    tech: "技术 / 系统设计", techTitle: "智能系统，\n边界清晰。", techIntro: "模型只是起点。通过区分能力评测、认知协调、任务执行和独立验证，让技术体系能够被理解、审查与追溯。",
    across: "贯穿各层", techIndex: "四层架构", techIndexIntro: "一个操作系统、六个基础引擎、在其上运行的服务，以及它们所服务的产业。研究接口不等于已经通过真实生产集成验证。",
    techPrinciple: "设计原则", techQuote: "没有责任边界的强大能力，不是真正的进步。", techNote: "明确系统职责是一种工程承诺，但并不代表已经取得生产认证。",
    products: "探索产品", evidence: "查看证据", reach: "从技术走向真实世界。",
    research: "研究 / 前沿", researchTitle: "未来的边界，\n始于开放的问题。", researchIntro: "我们展示研究方向、技术成熟度和尚未解决的问题。原型不等于产品，自动化测试不等于真实场景验证。",
    researchIndex: "当前研究方向", researchStatus: "当前阶段", researchBoundary: "尚待验证的边界", researchProcess: "从问题到证据",
    researchSteps: ["研究假设", "原型", "评测", "安全审查", "受控验证"],
    researchFoot: "用证据衡量进展，而不是仅看版本数字。", architecture: "探索技术架构",
    product: "产品 / 实际应用", productTitle: "触手可及的\n智能体验。", productIntro: "不同产品承载同一个愿景。逐一了解能力与实际可用范围；各产品的成熟度、部署与集成状态均需独立判断。",
    productFeatured: "重点体验", productExplore: "探索产品", productMore: "更多智能应用", productNote: "具体产品可用性与系统集成情况以各产品实际验证结果为准。"
  }
} as const;

function EditorialIntro({ eyebrow, title, description, kind }: { eyebrow: string; title: string; description: string; kind: string }) {
  return <header className={"v7-deep-intro v7-deep-intro-" + kind}>
    <div className="v7-deep-orb" aria-hidden="true" />
    <div className="v7-deep-copy"><p className="v7-deep-eyebrow">{eyebrow}</p><h1>{title.split("\n").map((line, i) => <span key={i}>{line}</span>)}</h1><p className="v7-deep-description">{description}</p></div>
    <div className="v7-deep-bottom"><span>ONEAI LABS</span></div>
  </header>;
}

export function TechnologyEditorial({ locale }: { locale: Locale }) {
  const t = labels[locale];
  return <div className="v7-deep-page">
    <EditorialIntro eyebrow={t.tech} title={t.techTitle} description={t.techIntro} kind="technology" />
    <section className="v7-deep-index" aria-labelledby="v7-tech-index">
      <div className="v7-deep-index-header"><p className="v7-deep-eyebrow">{t.techIndex}</p><h2 id="v7-tech-index">{t.reach}</h2><p>{t.techIndexIntro}</p></div>
      <div className="v7-stack-list">
        {layers.filter(layer => layer.level || layer.id === "trust").sort((a, b) => (a.level ?? 9) - (b.level ?? 9)).map((layer) => <article key={layer.id} className="v7-stack-row">
          <div className="v7-stack-marker">{layer.level ? `${layer.level} / 4` : t.across}</div>
          <div><h3>{layer.name[locale]}</h3><p>{layer.note[locale]}</p><div className="v7-stack-systems">{layer.systems.map(id => { const system = getSystem(id); return <span key={id}>{system.name[locale]}</span>; })}</div></div>
          <Link href={localePath(locale, layerHref[layer.id])} aria-label={layer.name[locale]}><ArrowUpRight size={24}/></Link>
        </article>)}
      </div>
    </section>
    <div className={`x-page x-${locale}`}><ArchitectureStages locale={locale} /><GenesisDirections locale={locale} /></div>
    <section className="v7-principle"><p className="v7-deep-eyebrow">{t.techPrinciple}</p><blockquote>{t.techQuote}</blockquote><p>{t.techNote}</p><div className="v7-deep-actions"><Link href={localePath(locale, "/products")}>{t.products}<ArrowUpRight size={19}/></Link><Link href={localePath(locale, "/evidence")}>{t.evidence}<ArrowRight size={19}/></Link></div></section>
  </div>;
}

export function ResearchEditorial({ locale }: { locale: Locale }) {
  const t = labels[locale];
  return <div className="v7-deep-page">
    <EditorialIntro eyebrow={t.research} title={t.researchTitle} description={t.researchIntro} kind="research" />
    <section className="v7-research-index" aria-labelledby="v7-research-index-heading">
      <p className="v7-deep-eyebrow">{t.researchIndex} / {String(researchEntries.length).padStart(2, "0")}</p>
      <h2 id="v7-research-index-heading">{t.researchIndex}</h2>
      <Link className="vision-entry" href={localePath(locale, "/vision")}><strong>{locale === "zh" ? "OneAI Labs Ω 愿景白皮书" : "OneAI Labs Ω, the vision white paper"}</strong><span>{locale === "zh" ? "研究纲领、五个假设与十个研究问题" : "The research programme, five hypotheses and ten questions"}<ArrowUpRight size={17} aria-hidden="true"/></span></Link>
      <Link className="vision-entry" href={localePath(locale, "/research/evidence")}><strong>{locale === "zh" ? "研究证据中心" : "Research evidence center"}</strong><span>{locale === "zh" ? "方法、基线、限制与负面结果" : "Methods, baselines, limits and negative results"}<ArrowUpRight size={17} aria-hidden="true"/></span></Link>
      {researchEntries.map((track,i)=><article className="v7-research-entry" key={track.id}>
        <span className="v7-research-number">0{i+1}</span>
        <div><h3><Link className="v8-research-title-link" href={localePath(locale,track.researchHref ?? track.href)}>{track.name}<ArrowUpRight size={20} aria-hidden="true"/></Link></h3><p>{track.summary[locale]}</p></div>
        <div className="v7-research-evidence"><span>{t.researchStatus}</span><strong>{railFacts(locale)[track.id].maturity}</strong><span>{t.researchBoundary}</span><p>{track.boundary[locale]}</p></div>
      </article>)}
    </section>
    <section className="v7-process"><p className="v7-deep-eyebrow">{t.researchProcess}</p><div className="v7-process-steps">{t.researchSteps.map((step,i)=><div key={step}><span>0{i+1}</span><strong>{step}</strong></div>)}</div><p>{t.researchFoot}</p><Link href={localePath(locale, "/ecosystem")}>{t.architecture}<ArrowUpRight size={19} aria-hidden="true"/></Link></section>
  </div>;
}

export function ProductsEditorial({ locale }: { locale: Locale }) {
  const t = labels[locale];
  const featured=productEntries.find(item=>item.featured);
  const others=productEntries.filter(item=>!item.featured);
  return <div className="v7-deep-page">
    <EditorialIntro eyebrow={t.product} title={t.productTitle} description={t.productIntro} kind="products" />
    {featured && <section className="v7-product-feature">
      <div><p className="v7-deep-eyebrow">{t.productFeatured} / 01</p><h2>{featured.name}</h2><p>{featured.summary[locale]}</p><Link href={localePath(locale,featured.href)}>{t.productExplore}<ArrowUpRight size={19} aria-hidden="true"/></Link></div>
      <div className="v7-product-sculpture" aria-hidden="true"><div className="v7-product-sculpture-inner"/><span>INTELLIGENCE / IN PRACTICE</span></div>
    </section>}
    <section className="v7-product-index"><p className="v7-deep-eyebrow">{t.productMore}</p><h2>{t.productMore}</h2>
      {others.map((item,i)=><Link className="v7-product-row" key={item.id} href={localePath(locale,item.href)}>
        <span>0{i+2}</span>
        <div><small>{railFacts(locale)[item.id].maturity}</small><strong>{item.name}</strong><p>{item.summary[locale]}</p></div><ArrowUpRight size={24} aria-hidden="true"/>
      </Link>)}
      <p className="v7-product-disclaimer">{t.productNote}</p>
    </section>
  </div>;
}
