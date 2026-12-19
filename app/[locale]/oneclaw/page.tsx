import { SystemRecord } from "@/components/omega/SystemRecord";
import Link from "next/link";
import { ArrowUpRight, LockKeyhole, ShieldCheck, ClipboardCheck, Workflow } from "lucide-react";
import { localePath } from "@/lib/i18n";
import { pageMetadata, type PageParams } from "@/lib/seo";

const content = {
  en: {
    eyebrow:"ONECLAW / GOVERNED EXECUTION SYSTEM",
    title:"Action needs authority.",
    intro:"OneClaw is an independent agent execution system focused on scoped tool access, controlled actions and inspectable results. It is presented separately from TheOne's planning and OneMission's task coordination.",
    status:"Execution-system development · deployment-specific",
    items:[
      {title:"Permission before execution",body:"A proposed action does not grant itself authority. Tool access and external effects must respect explicit scopes and operator approval."},
      {title:"Controlled execution",body:"Execution boundaries, idempotency, failure recovery and sandbox protections are engineering goals to verify against each deployed release."},
      {title:"Evidence and accountability",body:"Operations should yield inspectable outcomes, including refusal, failure and independent verification where appropriate."}
    ],
    boundaryTitle:"A project page, not a certification.",
    boundary:"The public status of the OneClaw runtime, endpoint accessibility and particular integrations have not been independently verified here. A conceptual association with other OneAI Labs systems is not a proven live service connection.",
    architecture:"Explore Agent Systems",contact:"Discuss OneClaw"
  },
  zh: {
    eyebrow:"ONECLAW / 受治理执行系统",
    title:"行动必须有授权。",
    intro:"OneClaw 是独立研发的智能体执行系统，聚焦受限工具访问、受控操作和可复核结果。它与 TheOne 的目标规划、OneMission 的任务协调分别承担不同职责。",
    status:"执行系统研发 · 具体能力以部署为准",
    items:[
      {title:"先授权，后执行",body:"生成操作建议不代表获得操作权限。工具使用与外部影响必须遵守明确范围和必要的人工审批。"},
      {title:"受控任务执行",body:"权限边界、幂等处理、故障恢复与沙箱保护属于需要在对应部署版本中逐项验证的工程能力。"},
      {title:"证据与责任追踪",body:"执行应产生可复核结果，并如实呈现拒绝、失败和需要独立验证的情况。"}
    ],
    boundaryTitle:"项目介绍不等于生产认证。",
    boundary:"本页未独立验证 OneClaw 的公开运行状态、服务端点可访问性及具体集成关系。OneAI Labs 生态中的品牌关联不代表已形成生产级系统连接。",
    architecture:"探索 Agent Systems",contact:"交流 OneClaw"
  }
} as const;

const icons = [LockKeyhole, Workflow, ClipboardCheck] as const;

export async function generateMetadata({params}:PageParams) {
  const {locale}=await params;
  return pageMetadata(locale,"/oneclaw",{
    en:{title:"OneClaw — Governed Agent Execution | OneAI Labs",description:"OneClaw agent execution system: permission-scoped tool use, controlled action and verification boundaries."},
    zh:{title:"OneClaw — 受治理智能体执行 | OneAI Labs",description:"了解 OneClaw 受治理执行系统的权限边界、工具调用和结果验证原则。"}
  });
}

export default async function OneClawPage({params}:PageParams) {
  const {locale}=await params;const t=content[locale];
  return <div className="v8-research-project">
    <header className="v8-research-project-hero">
      <p className="v8-research-eyebrow"><ShieldCheck size={16} aria-hidden="true"/>{t.eyebrow}</p>
      <h1>{t.title}</h1>
      <p className="v8-research-question">{t.intro}</p>
      <span className="v8-research-maturity">{t.status}</span>
    </header>
    <section className="v8-research-parts" aria-label={locale==="zh"?"OneClaw 职责":"OneClaw responsibilities"}>
      {t.items.map((item,i)=>{const Icon=icons[i];return <article key={item.title}>
        <span className="v8-research-number"><Icon size={24} aria-hidden="true"/></span>
        <div><h2>{item.title}</h2><p>{item.body}</p></div>
      </article>})}
    </section>
    <SystemRecord id="oneclaw" locale={locale} />

    <section className="v8-research-boundary">
      <p className="v7-deep-eyebrow">EXECUTION / EVIDENCE / AUTHORITY</p>
      <h2>{t.boundaryTitle}</h2>
      <p>{t.boundary}</p>
      <div className="v8-research-actions">
        <Link href={localePath(locale,"/agent-os")}>{t.architecture}<ArrowUpRight size={17} aria-hidden="true"/></Link>
        <Link href={localePath(locale,"/contact")}>{t.contact}<ArrowUpRight size={17} aria-hidden="true"/></Link>
      </div>
    </section>
  </div>;
}
