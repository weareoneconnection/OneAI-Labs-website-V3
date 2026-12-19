import { SystemRecord } from "@/components/omega/SystemRecord";
import Link from "next/link";
import { ArrowUpRight, Bot, Workflow, ShieldCheck, ClipboardCheck } from "lucide-react";
import { localePath } from "@/lib/i18n";
import { pageMetadata, type PageParams } from "@/lib/seo";

const copy = {
  en: {
    eyebrow:"ONEAI BOT / INDEPENDENT AGENT PRODUCT",
    title:"An agent built for meaningful work.",
    intro:"OneAI Bot is an independent assistant and agent development project exploring reliable multi-step task handling, tool-use boundaries and reviewable outputs.",
    status:"Independent product development",
    sections:[
      {title:"Plan and coordinate",body:"Break a user-approved goal into understandable steps without presenting a plan as an already-completed action."},
      {title:"Govern tool use",body:"Actions outside the conversation require clear authority, available tools and appropriate confirmation."},
      {title:"Verify and review",body:"Track execution evidence, detect failed steps and make limitations visible to the operator."}
    ],
    note:"This page describes product direction. It does not certify availability, full autonomy, production integrations or benchmark superiority. Capabilities depend on the specific deployed release.",
    back:"Explore the ecosystem",contact:"Discuss OneAI Bot"
  },
  zh: {
    eyebrow:"ONEAI BOT / 独立智能体产品",
    title:"面向真实任务的智能体。",
    intro:"OneAI Bot 是独立的助手与智能体研发产品，重点探索可靠的多步骤任务处理、受控工具使用及可复核的执行结果。",
    status:"独立产品研发中",
    sections:[
      {title:"任务规划与协同",body:"将用户授权的目标拆分为明确步骤，不把拟定计划描述为已经执行完成的操作。"},
      {title:"工具使用治理",body:"对话之外的操作必须遵守明确授权、可用工具及必要的确认流程。"},
      {title:"结果验证与复核",body:"保留执行证据、识别失败步骤，并向使用者说明真实能力边界。"}
    ],
    note:"本页面介绍产品研发方向，不代表已通过生产认证、具备无限自主能力或已完成特定平台集成。实际功能以当前部署版本为准。",
    back:"探索完整生态",contact:"交流 OneAI Bot"
  }
} as const;

export async function generateMetadata({params}:PageParams){
  const {locale}=await params;
  return pageMetadata(locale,"/oneai-bot",{
    en:{title:"OneAI Bot — Independent Agent Product | OneAI Labs",description:"Explore the OneAI Bot independent agent product and its permission, execution and evidence boundaries."},
    zh:{title:"OneAI Bot — 独立智能体产品 | OneAI Labs",description:"了解 OneAI Bot 独立智能体产品的研发方向、执行边界及验证原则。"}
  });
}

export default async function OneAIBotPage({params}:PageParams){
  const {locale}=await params; const t=copy[locale];
  const icons=[Workflow,ShieldCheck,ClipboardCheck];
  return <div className="v8-research-project">
    <header className="v8-research-project-hero">
      <p className="v8-research-eyebrow"><Bot size={16} aria-hidden="true"/>{t.eyebrow}</p>
      <h1>{t.title}</h1>
      <p className="v8-research-question">{t.intro}</p>
      <span className="v8-research-maturity"><ShieldCheck size={16} aria-hidden="true"/>{t.status}</span>
    </header>
    <section className="v8-research-parts" aria-label={locale==="zh"?"产品研发方向":"Product development directions"}>
      {t.sections.map((part,i)=>{const Icon=icons[i];return <article key={part.title}>
        <span className="v8-research-number"><Icon size={22} aria-hidden="true"/></span>
        <div><h2>{part.title}</h2><p>{part.body}</p></div>
      </article>})}
    </section>
    <SystemRecord id="oneai-bot" locale={locale} />

    <section className="v8-research-boundary">
      <p className="v7-deep-eyebrow">SCOPE / VALIDATION</p>
      <h2>{locale==="zh"?"能力需要验证，执行需要授权。":"Capability needs evidence. Execution needs authority."}</h2>
      <p>{t.note}</p>
      <div className="v8-research-actions">
        <Link href={localePath(locale,"/ecosystem")}>{t.back}<ArrowUpRight size={17} aria-hidden="true"/></Link>
        <Link href={localePath(locale,"/contact")}>{t.contact}<ArrowUpRight size={17} aria-hidden="true"/></Link>
      </div>
    </section>
  </div>;
}
