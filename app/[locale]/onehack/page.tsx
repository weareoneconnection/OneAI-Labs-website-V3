import Link from "next/link";
import { ArrowUpRight, Fingerprint, ShieldCheck, ScanSearch, FileCheck2 } from "lucide-react";
import { localePath } from "@/lib/i18n";
import { pageMetadata, type PageParams } from "@/lib/seo";

const copy = {
  en: {
    eyebrow:"ONEHACK / APPLIED SECURITY RESEARCH", title:"Security intelligence.\nUnder human authority.",
    body:"OneHack is a standalone security research and assessment agent project. Its direction is controlled security analysis, hypothesis testing and auditable findings — not unsupervised activity against third-party systems.",
    note:"Development and service availability are not independently certified here. The public Railway address is an API deployment endpoint, not a verified consumer-facing product experience.",
    stage:"RESEARCH & CONTROLLED ASSESSMENT", strengths:[
      {name:"Scope first",detail:"Explicit targets, owners and authorization boundaries before any assessment.",icon:"scope"},
      {name:"Evidence-oriented analysis",detail:"Connect findings to observations, reproducible checks and operator review.",icon:"evidence"},
      {name:"Operator-controlled execution",detail:"Require clear permission for actions with external impact.",icon:"control"}
    ],
    disclaimer:"OneHack is presented as an independent R&D product. The page makes no claim of security certification, publicly accessible interactive demo or guaranteed exploitation capability.",
    explore:"Explore related research",contact:"Discuss an authorized assessment"
  },
  zh: {
    eyebrow:"ONEHACK / 应用安全研究",title:"安全智能，\n始终在人类授权之下。",
    body:"OneHack 是独立研发的安全研究与评估智能体项目，重点探索受控安全分析、假设验证与可审计的研究发现，不将针对第三方系统的无授权行为包装为产品能力。",
    note:"本页未独立认证其生产可用性。所提供的 Railway 地址属于 API 部署入口，并非已经验证可供普通用户使用的产品官网。",
    stage:"安全研究与受控评估",strengths:[
      {name:"授权范围优先",detail:"明确测试对象、负责人、所有权与授权边界。",icon:"scope"},
      {name:"证据驱动分析",detail:"把研究结论关联到观察记录、可复核检查与人工审阅。",icon:"evidence"},
      {name:"人工监督执行",detail:"涉及外部系统影响的操作，必须具备明确权限。",icon:"control"}
    ],
    disclaimer:"OneHack 按独立研发产品呈现；本页不宣称具备尚未验证的安全认证、公开可用的交互演示或保证成功的漏洞利用能力。",
    explore:"探索研究体系",contact:"交流授权安全评估"
  }
} as const;

export async function generateMetadata({params}:PageParams){
  const {locale}=await params;
  return pageMetadata(locale,"/onehack",{
    en:{title:"OneHack — Authorized Security Research | OneAI Labs",description:"An independent OneAI Labs security research and controlled assessment agent project."},
    zh:{title:"OneHack — 授权安全研究 | OneAI Labs",description:"OneAI Labs 独立安全研究与受控评估智能体项目。"}
  });
}
export default async function OneHackPage({params}:PageParams){
  const {locale}=await params;const t=copy[locale];
  return <div className="v73-onehack">
    <header className="v73-onehack-hero">
      <div className="v73-onehack-grid" aria-hidden="true" />
      <p className="v7-deep-eyebrow">{t.eyebrow}</p>
      <h1>{t.title.split("\n").map((line,i)=><span key={i}>{line}</span>)}</h1>
      <p className="v73-onehack-intro">{t.body}</p>
      <span className="v73-onehack-status"><ShieldCheck size={16} aria-hidden="true"/>{t.stage}</span>
    </header>
    <section className="v73-onehack-principles" aria-label={locale==="zh"?"研究原则":"Research principles"}>
      {t.strengths.map((item,i)=>{const Icon=i===0?Fingerprint:i===1?ScanSearch:FileCheck2;return <article key={item.name}>
        <div className="v73-onehack-index"><span>0{i+1}</span><Icon size={26} strokeWidth={1.4} aria-hidden="true"/></div>
        <h2>{item.name}</h2><p>{item.detail}</p>
      </article>})}
    </section>
    <section className="v73-onehack-boundary">
      <p className="v7-deep-eyebrow">PRODUCT MATURITY / RESEARCH</p>
      <h2>{locale==="zh"?"能力需要证据，行动需要授权。":"Capability needs evidence. Action needs authority."}</h2>
      <p>{t.note}</p><p>{t.disclaimer}</p>
      <div className="v73-onehack-actions">
        <Link href={localePath(locale,"/research")}>{t.explore}<ArrowUpRight size={18} aria-hidden="true"/></Link>
        <Link href={localePath(locale,"/contact")}>{t.contact}<ArrowUpRight size={18} aria-hidden="true"/></Link>
      </div>
    </section>
  </div>
}
