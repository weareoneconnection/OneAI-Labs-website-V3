import Link from "next/link";
import { ArrowUpRight, Boxes, GitBranch, ShieldCheck, RotateCcw, FileCheck2 } from "lucide-react";
import { localePath } from "@/lib/i18n";
import { pageMetadata, type PageParams } from "@/lib/seo";

const copy = {
  en: {
    eyebrow: "AI RECYCLE OS / RESEARCH & DEVELOPMENT",
    title: "Give digital assets\na second life.",
    intro: "AI Recycle OS is an independent asset-regeneration and lifecycle research platform. Its current reference implementation provides deterministic source cleanup, recoverable jobs, static evaluation and auditable artifact records.",
    state: "IN RESEARCH & DEVELOPMENT / REFERENCE PLATFORM",
    index: "WHAT THE REFERENCE PLATFORM DOES",
    features: [
      { name: "Asset lifecycle", detail: "Import source-code assets, record versions and trace their origin." },
      { name: "Controlled regeneration", detail: "Run versioned cleanup and line-ending normalization strategies through recoverable, leased jobs." },
      { name: "Evaluation and evidence", detail: "Record static scan results, content-addressed artifacts, passports and release-readiness blockers." },
      { name: "Governance boundaries", detail: "Use tenant-aware access, role checks, audit records and explicit rights assertions." }
    ],
    boundaryLabel: "CURRENT ENGINEERING BOUNDARY",
    boundaryTitle: "Trust the evidence.\nNot the promise.",
    boundary: "The bundled implementation is not an autonomous AI code repair engine, a public asset marketplace or a certified production release. Static-only checks do not establish functional correctness. PostgreSQL support and remote OneForge/OneClaw interfaces require separate deployment and integration verification.",
    next: "The direction: evolve from reliable workflows toward independently validated AI-assisted regeneration. That capability is a roadmap, not a released feature.",
    contact: "Discuss AI Recycle OS", research: "Explore research", source: "Source repository"
  },
  zh: {
    eyebrow: "AI RECYCLE OS / 数字资产再生研发",
    title: "让数字资产，\n焕发新的生命力。",
    intro: "AI Recycle OS 是独立研发的数字资产再生与生命周期平台。当前参考实现已具备确定性源代码清理、可恢复任务、静态评估和可审计产物记录等基础能力。",
    state: "正在研发 / 参考平台",
    index: "已实现的参考平台能力",
    features: [
      { name: "资产生命周期", detail: "导入源代码资产，记录版本、来源与历史变更。" },
      { name: "受控再生任务", detail: "通过带有租约、重试和恢复能力的任务流程，执行代码清理与换行符规范化策略。" },
      { name: "评估与证据记录", detail: "记录静态扫描结果、内容寻址产物、资产护照及发布准备度阻断项。" },
      { name: "治理与权限边界", detail: "通过租户范围、角色限制、审计记录和版权声明检查，建立基础治理能力。" }
    ],
    boundaryLabel: "当前工程能力边界",
    boundaryTitle: "用证据证明能力，\n而非依靠承诺。",
    boundary: "当前版本尚不是自主 AI 代码修复引擎、公开资产交易市场或已通过生产认证的平台。静态检查不等于功能正确性验证。PostgreSQL 支持及 OneForge、OneClaw 远程接口仍需独立部署和集成验收。",
    next: "未来方向是从可靠工作流发展为经过独立验证的 AI 辅助资产再生；这属于研发规划，并非当前已发布能力。",
    contact: "交流 AI Recycle OS", research: "探索研究方向", source: "查看源代码"
  }
} as const;

const icons = [Boxes, RotateCcw, FileCheck2, ShieldCheck];

export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/ai-recycle", {
    en: { title: "AI Recycle OS — Digital Asset Regeneration | OneAI Labs", description: "Explore the independent AI Recycle OS asset lifecycle and regeneration research platform, its implemented reference workflows and validation boundaries." },
    zh: { title: "AI Recycle OS — 数字资产再生平台 | OneAI Labs", description: "了解 AI Recycle OS 数字资产生命周期与再生研发平台的参考实现、可信治理能力及验证边界。" }
  });
}

export default async function AIRecyclePage({ params }: PageParams) {
  const { locale } = await params;
  const t = copy[locale];
  return <main className="v74-recycle">
    <header className="v74-recycle-hero">
      <div className="v74-recycle-art" aria-hidden="true"><span /><span /><span /></div>
      <div className="v74-recycle-hero-inner">
        <p className="v7-deep-eyebrow">{t.eyebrow}</p>
        <h1>{t.title.split("\n").map((line, i) => <span key={i}>{line}</span>)}</h1>
        <p className="v74-recycle-lead">{t.intro}</p>
        <div className="v74-recycle-status"><GitBranch size={16} aria-hidden="true"/>{t.state}</div>
      </div>
    </header>
    <section className="v74-recycle-features" aria-labelledby="recycle-features-heading">
      <p className="v7-deep-eyebrow">{t.index}</p>
      <h2 id="recycle-features-heading">AI Recycle OS</h2>
      <div className="v74-recycle-feature-grid">{t.features.map((feature, i) => {
        const Icon = icons[i];
        return <article key={feature.name}>
          <div className="v74-recycle-feature-header"><span>0{i+1}</span><Icon size={24} strokeWidth={1.4} aria-hidden="true"/></div>
          <h3>{feature.name}</h3><p>{feature.detail}</p>
        </article>;
      })}</div>
    </section>
    <section className="v74-recycle-boundaries" aria-labelledby="recycle-boundaries-heading">
      <p className="v7-deep-eyebrow">{t.boundaryLabel}</p>
      <h2 id="recycle-boundaries-heading">{t.boundaryTitle.split("\n").map((line,i)=><span key={i}>{line}</span>)}</h2>
      <p>{t.boundary}</p><p>{t.next}</p>
      <div className="v74-recycle-actions">
        <Link href={localePath(locale,"/contact")}>{t.contact}<ArrowUpRight size={18} aria-hidden="true"/></Link>
        <Link href={localePath(locale,"/research")}>{t.research}<ArrowUpRight size={18} aria-hidden="true"/></Link>
        <a href="https://github.com/weareoneconnection/airecycle" target="_blank" rel="noopener noreferrer">{t.source}<ArrowUpRight size={18} aria-hidden="true"/></a>
      </div>
    </section>
  </main>;
}
