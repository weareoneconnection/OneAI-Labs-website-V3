"use client";

import { useState, useRef, useEffect, useCallback, type PointerEvent, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, FileSearch, Code2, FileText, History, ShieldCheck, ArrowLeft, ArrowRight, Layers, FlaskConical, Network, Hand } from "lucide-react";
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
  const [position,setPosition]=useState({index:0,progress:0,atStart:true,atEnd:false});
  const rail=useRef<HTMLDivElement>(null);
  const drag=useRef<{id:number;x:number;left:number;moved:boolean}|null>(null);
  const suppressClick=useRef(false);
  const order=["oneai-core","oneforge","theone","onemind","onegpu","onefield"];
  const rank=(id:string)=>order.includes(id)?order.indexOf(id):order.length;
  const entries=ecosystemEntries.filter(entry=>filter==="all"||entry.category===filter).sort((a,b)=>rank(a.id)-rank(b.id));
  const tabs: {id:Filter;name:string}[]=[{id:"all",name:t.all},{id:"product",name:t.product},{id:"platform",name:t.platform},{id:"research",name:t.research}];
  const updatePosition=useCallback(()=>{
    const el=rail.current;if(!el)return;
    const max=Math.max(0,el.scrollWidth-el.clientWidth);
    const left=Math.max(0,el.scrollLeft);
    const children=Array.from(el.children) as HTMLElement[];
    const first=children[0]?.offsetLeft??0;
    let index=0;
    for(let i=0;i<children.length;i++){if(children[i].offsetLeft-first<=left+8)index=i;}
    setPosition({index,progress:max>0?Math.min(1,left/max):1,atStart:left<=2,atEnd:left>=max-2});
  },[]);
  useEffect(()=>{
    const el=rail.current;if(!el)return;
    el.scrollLeft=0;
    const observer=new ResizeObserver(updatePosition);observer.observe(el);
    const frame=requestAnimationFrame(updatePosition);
    return()=>{observer.disconnect();cancelAnimationFrame(frame);};
  },[filter,updatePosition]);
  function move(direction:number){
    const el=rail.current;if(!el)return;
    const child=el.children[0] as HTMLElement|undefined;
    const step=(child?.getBoundingClientRect().width??300)+14;
    el.scrollBy({left:direction*step,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  function keyNavigate(e:KeyboardEvent<HTMLDivElement>){
    if(e.target!==e.currentTarget)return;
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();move(e.key==="ArrowRight"?1:-1);}
    else if(e.key==="Home"||e.key==="End"){e.preventDefault();const el=rail.current;if(el)el.scrollTo({left:e.key==="Home"?0:el.scrollWidth,behavior:"instant"});}
  }
  function pointerDown(e:PointerEvent<HTMLDivElement>){
    if(e.pointerType!=="mouse"||e.button!==0||!rail.current||(e.target as HTMLElement).closest("a,button,summary,details,input"))return;
    suppressClick.current=false;
    drag.current={id:e.pointerId,x:e.clientX,left:rail.current.scrollLeft,moved:false};
  }
  function pointerMove(e:PointerEvent<HTMLDivElement>){
    const d=drag.current;const el=rail.current;if(!d||!el||d.id!==e.pointerId)return;
    if(!d.moved&&Math.abs(e.clientX-d.x)>6){d.moved=true;el.setPointerCapture(e.pointerId);el.dataset.dragging="true";}
    if(d.moved){el.scrollLeft=d.left-(e.clientX-d.x);e.preventDefault();}
  }
  function pointerEnd(e:PointerEvent<HTMLDivElement>){
    const el=rail.current;const d=drag.current;if(!el||!d||d.id!==e.pointerId)return;
    suppressClick.current=d.moved;drag.current=null;delete el.dataset.dragging;
    if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);
    updatePosition();
  }
  const zh=locale==="zh";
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
      <div className="v9-rail-toolbar">
        <div className="v9-filters" role="group" aria-label={zh?"筛选项目类别":"Filter projects by category"}>
          {tabs.map(tab=>{const Icon=tab.id==="product"?Layers:tab.id==="platform"?Network:tab.id==="research"?FlaskConical:null;return <button type="button" key={tab.id} className={filter===tab.id?"active":""} aria-pressed={filter===tab.id} onClick={()=>setFilter(tab.id)}>{Icon&&<Icon size={16} aria-hidden="true"/>}{tab.name}</button>;})}
        </div>
        <div className="v9-rail-arrows"><button type="button" disabled={position.atStart} aria-label={zh?"向左浏览":"Previous project"} onClick={()=>move(-1)}><ArrowLeft size={21}/></button><button type="button" disabled={position.atEnd} aria-label={zh?"向右浏览":"Next project"} onClick={()=>move(1)}><ArrowRight size={21}/></button></div>
      </div>
      <div className="v9-project-grid v9-card-rail" ref={rail} tabIndex={0} role="region" aria-label={zh?"横向项目目录":"Scrollable project catalog"} onScroll={updatePosition} onKeyDown={keyNavigate} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onLostPointerCapture={pointerEnd} onPointerLeave={e=>{if(drag.current&&!drag.current.moved)pointerEnd(e);}} onClickCapture={e=>{if(suppressClick.current){suppressClick.current=false;if(!(e.target as Element).closest("a,summary,button")){e.preventDefault();e.stopPropagation();}}}}>
        {entries.map(entry=>{const Icon=entry.category==="product"?Layers:entry.category==="platform"?Network:FlaskConical;return <article className="v9-rail-card" data-project={entry.id} data-category={entry.category} key={entry.id}>
          <div className="v9-rail-art" aria-hidden="true"><i/><i/><i/><i/></div>
          <div className="v9-rail-card-content"><span className="v9-rail-tag"><Icon size={15} aria-hidden="true"/>{entry.category==="product"?t.product:entry.category==="platform"?t.platform:t.research}</span>
          <h3>{entry.name}</h3><p>{entry.summary[locale]}</p>
          <div className="v9-rail-card-bottom"><div className="v9-rail-card-actions"><Link href={localePath(locale,entry.href)}>{t.view}<ArrowUpRight size={15} aria-hidden="true"/></Link><details className="v9-rail-details"><summary aria-label={(zh?"查看验证边界：":"Validation boundary: ")+entry.name}>•••</summary><div><strong>{entry.stage[locale]}</strong><p><strong>{t.boundary}: </strong>{entry.boundary[locale]}</p></div></details></div></div></div>
        </article>;})}
      </div>
      <div className="v9-rail-footer"><span className="v9-rail-count" aria-live="polite">{String(position.index+1).padStart(2,"0")} / {String(entries.length).padStart(2,"0")}</span><div className="v9-rail-progress" role="progressbar" aria-label={zh?"浏览进度":"Browse progress"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(position.progress*100)}><span style={{width:`${Math.max(8,position.progress*100)}%`}}/></div><span className="v9-rail-hint"><Hand size={17} aria-hidden="true"/>{zh?"拖动或使用方向键探索":"Drag to explore"}</span><div className="v9-key-hint"><kbd>←</kbd><kbd>→</kbd><span>{zh?"或使用方向键":"or use arrow keys"}</span></div></div>
    </section>
  </div>;
}
