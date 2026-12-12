"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, FileSearch, Code2, FileText, History, ShieldCheck } from "lucide-react";
import { ecosystemEntries, type EcosystemCategory } from "@/data/ecosystem";
import { localePath, type Locale } from "@/lib/i18n";

type Filter = "all" | EcosystemCategory;

const scripts = [
  { icon:Code2, label:"Autonomous Coding", zh:"自主编程", en:"Request → proposed changes → tests → review", cn:"需求 → 代码修改 → 测试 → 审查", href:"/theone" },
  { icon:FileSearch, label:"Deep Research", zh:"深度研究", en:"Question → sources → synthesis → citations", cn:"问题 → 资料 → 综合分析 → 来源引用", href:"/theone" },
  { icon:FileText, label:"Document Intelligence", zh:"文档智能", en:"Input → extraction → draft → human check", cn:"资料 → 提取 → 草稿 → 人工复核", href:"/theone" },
  { icon:History, label:"Continuous Work", zh:"持续任务", en:"Goal → checkpoints → authorized actions → verification", cn:"目标 → 检查点 → 授权执行 → 结果验收", href:"/mission" }
] as const;
const localeCopy = {
  en:{
    proof:"03 / INTELLIGENCE IN ACTION", title:"From possibility to proof.",
    body:"Explore four representative workflows. These are capability pathways, not claims of live executions, customer deployments or independently verified benchmarks.",
    mode:"Workflow outline · Not a verified case study", inspect:"Explore capability", evidence:"View published evidence", explain:"Only source-backed tests and real execution records qualify as verified case studies.",
    atlas:"04 / EXPLORE BY PURPOSE", atlasTitle:"Find the right part of OneAI Labs.",
    atlasBody:"Products, platform capabilities and independent research remain distinct. A listing does not imply production integration or public availability.",
    all:"All", product:"Products", platform:"Infrastructure", research:"Research", view:"View project", boundary:"Validation boundary"
  },
  zh:{
    proof:"03 / 智能真实落地", title:"从技术可能，走向可验证成果。",
    body:"探索四类代表性任务流程。这些是能力路径说明，不代表已经完成真实生产任务、客户交付或独立基准验证。",
    mode:"工作流示意 · 非已验证案例", inspect:"了解能力", evidence:"查看公开证据", explain:"只有具备真实执行记录与来源依据的测试，才能作为已验证案例公开。",
    atlas:"04 / 按用途探索", atlasTitle:"找到适合你的 OneAI Labs 系统。",
    atlasBody:"产品、基础设施与独立研究分别展示。出现在目录中不代表已生产集成或对公众开放。",
    all:"全部", product:"产品", platform:"基础设施", research:"独立研究",view:"查看项目",boundary:"验证边界"
  }
} as const;

export function V9ActionAndAtlas({locale}:{locale:Locale}){
  const t=localeCopy[locale];
  const [filter,setFilter]=useState<Filter>("all");
  const entries=ecosystemEntries.filter(entry=>filter==="all"||entry.category===filter);
  const tabs: {id:Filter;name:string}[]=[{id:"all",name:t.all},{id:"product",name:t.product},{id:"platform",name:t.platform},{id:"research",name:t.research}];
  return <div className="v9-shell">
    <section className="v9-action" aria-labelledby="v9-proof-heading">
      <div className="v9-intro"><p className="v9-eyebrow">{t.proof}</p><h2 id="v9-proof-heading">{t.title}</h2><p>{t.body}</p></div>
      <div className="v9-case-grid">
        {scripts.map(({icon:Icon,label,zh,en,cn,href},index)=><article className="v9-case" key={label}>
          <div className="v9-case-top"><span>{String(index+1).padStart(2,"0")}</span><Icon size={24} aria-hidden="true"/></div>
          <h3>{locale==="zh"?zh:label}</h3>
          <p>{locale==="zh"?cn:en}</p>
          <span className="v9-case-status"><ShieldCheck size={14} aria-hidden="true"/>{t.mode}</span>
          <Link href={localePath(locale,href)}>{t.inspect}<ArrowUpRight size={16} aria-hidden="true"/></Link>
        </article>)}
      </div>
      <div className="v9-evidence-strip"><p><CheckCircle2 size={18} aria-hidden="true"/>{t.explain}</p><Link href={localePath(locale,"/evidence")}>{t.evidence}<ArrowUpRight size={16} aria-hidden="true"/></Link></div>
    </section>
    <section className="v9-atlas" aria-labelledby="v9-atlas-heading">
      <div className="v9-intro"><p className="v9-eyebrow">{t.atlas}</p><h2 id="v9-atlas-heading">{t.atlasTitle}</h2><p>{t.atlasBody}</p></div>
      <div className="v9-filters" role="group" aria-label={locale==="zh"?"筛选项目类别":"Filter projects by category"}>
        {tabs.map(tab=><button type="button" key={tab.id} className={filter===tab.id?"active":""} aria-pressed={filter===tab.id} onClick={()=>setFilter(tab.id)}>{tab.name}</button>)}
      </div>
      <div className="v9-project-grid" aria-live="polite">
        {entries.map(entry=><article className="v9-project" key={entry.id}><div className="v9-project-meta"><span>{entry.category==="product"?t.product:entry.category==="platform"?t.platform:t.research}</span><span>{entry.stage[locale]}</span></div>
          <h3>{entry.name}</h3><p>{entry.summary[locale]}</p>
          <small><strong>{t.boundary}: </strong>{entry.boundary[locale]}</small>
          <Link href={localePath(locale,entry.href)}>{t.view}<ArrowUpRight size={15} aria-hidden="true"/></Link></article>)}
      </div>
    </section>
  </div>;
}
