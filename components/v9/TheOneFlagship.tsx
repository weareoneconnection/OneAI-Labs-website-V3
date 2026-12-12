"use client";

import { useState, useRef, useId } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft, ArrowRight, Code2, Search, FileText, Mic2, Network, Workflow } from "lucide-react";
import { TheOneMark } from "@/components/brand/TheOneMark";
import { site } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";

export function TheOneFlagship({locale,detail=false}:{locale:Locale;detail?:boolean}){
 const zh=locale==="zh";
 const [screen,setScreen]=useState("home");
 const id=useId();
 const screens=[{id:"home",en:"Workspace",zh:"工作空间"},{id:"code",en:"Coding",zh:"编程"},{id:"automation",en:"Automation",zh:"自动化"},{id:"memory",en:"Memory",zh:"记忆"}];
 const Heading=detail?"h1":"h2";
 return <section className="v92-flagship v7-experience" aria-labelledby={id}>
  <div className="v92-flagship-inner">
   <div className="v92-flagship-copy">
    <p className="v92-label">{detail?"ONEAI LABS / FLAGSHIP PRODUCT":"03A / THE FLAGSHIP"}</p>
    <div className="v92-product-mark"><TheOneMark size={40}/><span>TheOne</span></div>
    <Heading id={id}>{zh?"不止回答。开始行动。":"Beyond answers. Into action."}</Heading>
    <p className="v92-mantra">One intelligence. Every agent.</p>
    <p className="v92-description">{zh?"一个面向编程、研究、创作、语音和持续任务的受治理智能工作空间。":"A governed intelligence workspace for coding, research, creation, voice and continuing work."}</p>
    <div className="v92-ctas"><a className="v92-primary" href={site.theOneAppUrl}>{zh?"立即体验":"Experience TheOne"}<ArrowUpRight size={17}/></a>
     {detail?<a className="v92-secondary" href={site.theOneDownloadUrl}>{zh?"下载桌面版":"Download Desktop"}<ArrowUpRight size={16}/></a>:<Link className="v92-secondary" href={localePath(locale,"/theone")}>{zh?"了解 TheOne":"Discover TheOne"}<ArrowUpRight size={16}/></Link>}
    </div>
   </div>
   <figure className="v92-screen">
    <div className="v92-screen-top"><span aria-hidden="true" className="v92-window-dots"><i/><i/><i/></span><span>TheOne / {zh?"产品界面":"Product workspace"}</span></div>
    <div className="v92-screen-image"><Image src={`/theone/${screen}-${locale}.webp`} alt={zh?"TheOne 历史版本产品界面":"TheOne product interface from a prior release"} width={1600} height={1000} sizes="(max-width: 900px) 94vw, 58vw" unoptimized /></div>
    <div className="v92-screen-tabs" role="group" aria-label={zh?"选择产品界面":"Select product screen"}>{screens.map(item=><button key={item.id} type="button" aria-pressed={screen===item.id} onClick={()=>setScreen(item.id)}>{item[locale]}</button>)}</div>
    <figcaption>{zh?"历史版本产品截图，含示例内容；非实时运行。":"Prior-release product screenshots with example content; not live execution."}</figcaption>
   </figure>
  </div>
 </section>;
}

const capabilities=[
 {id:"coding",icon:Code2,title:{en:"Build. Test. Ship.",zh:"构建、测试、交付。"},name:{en:"Coding",zh:"编程"},steps:{en:["Inspect repository","Propose changes","Run checks","Review output"],zh:["检查代码库","提出修改","执行检查","审查结果"]},path:"/product/coding",screen:"code"},
 {id:"research",icon:Search,title:{en:"Discover deeper.",zh:"深入探索。"},name:{en:"Research",zh:"研究"},steps:{en:["Define question","Find sources","Compare evidence","Draft sourced report"],zh:["明确问题","查找来源","比较证据","形成报告"]},path:"/features/research-writing"},
 {id:"creation",icon:FileText,title:{en:"Make ideas real.",zh:"让创意成为成果。"},name:{en:"Creation",zh:"创作"},steps:{en:["Inspect materials","Structure content","Create artifact","Review deliverable"],zh:["检查资料","组织内容","制作文件","复核成果"]},path:"/features/documents-design"},
 {id:"voice",icon:Mic2,title:{en:"Speak naturally.",zh:"自然交流。"},name:{en:"Voice",zh:"语音"},steps:{en:["Speak your intent","Clarify context","Review authorization","Respond"],zh:["表达意图","明确上下文","核对授权","回应"]},path:"/product/voice"},
 {id:"agents",icon:Network,title:{en:"Work together.",zh:"协同推进。"},name:{en:"Agents",zh:"智能体"},steps:{en:["Define objective","Coordinate roles","Authorize actions","Review evidence"],zh:["明确目标","协调角色","授权行动","复核证据"]},path:"/features/integrations"},
 {id:"continuity",icon:Workflow,title:{en:"Keep moving.",zh:"持续推进。"},name:{en:"Continuity",zh:"持续任务"},steps:{en:["Set goal","Create checkpoint","Resume approved work","Review outcome"],zh:["设置目标","创建检查点","恢复授权任务","复核结果"]},path:"/features/goals-automations",screen:"automation"}
] as const;
export function TheOneActions({locale,detail=false}:{locale:Locale;detail?:boolean}){
 const zh=locale==="zh", id=useId();
 const rail=useRef<HTMLDivElement>(null);
 const [active,setActive]=useState(0);
 function move(direction:number){const el=rail.current;if(!el)return;const card=el.firstElementChild;el.scrollBy({left:direction*((card?.getBoundingClientRect().width??300)+16),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});}
 return <section className="v92-actions v9-action" aria-labelledby={id}>
  <div className="v92-actions-head"><div><p className="v92-label">{detail?"THEONE / CAPABILITIES":"03B / INTELLIGENCE IN ACTION"}</p><h2 id={id}>{zh?"让智能真正完成工作。":"Intelligence that gets things done."}</h2><p>{zh?"探索 TheOne 的六种工作方式。":"Six ways to explore the TheOne experience."}</p></div><div className="v92-arrows"><button type="button" onClick={()=>move(-1)} aria-label={zh?"向左浏览":"Previous cards"}><ArrowLeft/></button><button type="button" onClick={()=>move(1)} aria-label={zh?"向右浏览":"Next cards"}><ArrowRight/></button></div></div>
  <div className="v92-cap-rail" ref={rail} tabIndex={0} role="region" aria-label={zh?"能力卡片":"Capability cards"} onKeyDown={e=>{if(e.target===e.currentTarget&&(e.key==="ArrowRight"||e.key==="ArrowLeft")){e.preventDefault();move(e.key==="ArrowRight"?1:-1);}}}>
   {capabilities.map((item,i)=>{const Icon=item.icon;return <article key={item.id} data-capability={item.id} className="v92-cap-card"><div className="v92-cap-top"><span>{String(i+1).padStart(2,"0")} / {item.name[locale]}</span><Icon size={20}/></div><h3>{item.title[locale]}</h3><div className="v92-cap-visual">{("screen" in item)?<Image src={`/theone/${item.screen}-${locale}.webp`} alt={zh?"历史版本产品截图":"Prior-release product screenshot"} width={800} height={500} sizes="320px" unoptimized/>:<div className="v92-mini-workflow">{item.steps[locale].map((step,j)=><div key={step}><span>{j+1}</span>{step}</div>)}</div>}</div><div className="v92-cap-footer"><span>{("screen" in item)?(zh?"历史界面":"Prior-release screen"):(zh?"工作流示意":"Workflow outline")}</span><button type="button" aria-expanded={active===i+1} onClick={()=>setActive(v=>v===i+1?0:i+1)}>{zh?"查看流程":"Explore flow"}<ArrowRight size={14}/></button></div>{active===i+1&&<div className="v92-cap-detail"><ol>{item.steps[locale].map(step=><li key={step}>{step}</li>)}</ol><a href={site.theOneWebsiteUrl+item.path}>{zh?"官方能力说明":"Official capability"}<ArrowUpRight size={14}/></a></div>}</article>;})}
  </div>
  <div className="v92-action-foot"><span>{zh?"流程示意并非真实执行记录；功能以产品实际版本为准。":"Illustrative workflows, not claims of live executions; availability varies by release."}</span><Link href={localePath(locale,"/evidence")}>{zh?"查看公开证据":"View published evidence"}<ArrowUpRight size={15}/></Link></div>
 </section>;
}
