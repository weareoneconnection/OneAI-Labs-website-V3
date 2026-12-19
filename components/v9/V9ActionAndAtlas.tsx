"use client";

import { useState, useRef, useEffect, useCallback, type PointerEvent, type KeyboardEvent } from "react";
import Link from "next/link";
import { ProductSignature } from "./ProductSignature";
import { TheOneActions } from "./TheOneFlagship";
import { ArrowUpRight, ArrowLeft, ArrowRight, Building2, FlaskConical, Hand, Layers, Network } from "lucide-react";
import { ecosystemEntries } from "@/data/ecosystem";
import type { Portfolio } from "@/data/strategy/omega";
import { localePath, type Locale } from "@/lib/i18n";

type Filter = "all" | Portfolio;
/** Class and maturity of every listed system, read from the strategic registry on the server. */
export type RailFacts = Record<string, { kind: Portfolio; kindLabel: string; maturity: string }>;

const localeCopy = {
  en:{
    atlas:"04 / EXPLORE BY PURPOSE", atlasTitle:"Intelligence, in every form.",
    atlasBody:"Discover the products, infrastructure and research shaping the future of intelligence.",
    all:"All", view:"View project", boundary:"Validation boundary"
  },
  zh:{
    atlas:"04 / 按用途探索", atlasTitle:"智能的万千形态。",
    atlasBody:"探索塑造智能未来的产品、基础设施与前沿研究。",
    all:"全部",view:"查看项目",boundary:"验证边界"
  }
} as const;

const icons: Partial<Record<Filter, typeof Layers>> = { flagship: Layers, engine: FlaskConical, service: Network, industry: Building2 };

export function V9ActionAndAtlas({locale,facts}:{locale:Locale;facts:RailFacts}){
  const t=localeCopy[locale];
  const [filter,setFilter]=useState<Filter>("all");
  const [position,setPosition]=useState({index:0,progress:0,atStart:true,atEnd:false});
  const rail=useRef<HTMLDivElement>(null);
  const drag=useRef<{id:number;x:number;left:number;moved:boolean}|null>(null);
  const suppressClick=useRef(false);
  const order=["theone","onemind","onefield","onegpu","oneyi","ai-recycle","oneforge","oneai-core","onemission","oneclaw","oneai-bot","digital-human","onehack","onevideo","construction","oneai-trading"];
  const rank=(id:string)=>order.includes(id)?order.indexOf(id):order.length;
  const entries=ecosystemEntries.filter(entry=>filter==="all"||facts[entry.id].kind===filter).sort((a,b)=>rank(a.id)-rank(b.id));
  const kinds:Filter[]=["flagship","engine","service","industry"];
  const tabs: {id:Filter;name:string}[]=[{id:"all",name:t.all},...kinds.map(id=>({id,name:Object.values(facts).find(item=>item.kind===id)?.kindLabel??id}))];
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
    <TheOneActions locale={locale} />
    <section className="v9-atlas" aria-labelledby="v9-atlas-heading">
      <div className="v9-intro"><p className="v9-eyebrow">{t.atlas}</p><h2 id="v9-atlas-heading">{t.atlasTitle}</h2><p>{t.atlasBody}</p></div>
      <div className="v9-rail-toolbar">
        <div className="v9-filters" role="group" aria-label={zh?"筛选项目类别":"Filter projects by category"}>
          {tabs.map(tab=>{const Icon=icons[tab.id];return <button type="button" key={tab.id} className={filter===tab.id?"active":""} aria-pressed={filter===tab.id} onClick={()=>setFilter(tab.id)}>{Icon&&<Icon size={16} aria-hidden="true"/>}{tab.name}</button>;})}
        </div>
        <div className="v9-rail-arrows"><button type="button" disabled={position.atStart} aria-label={zh?"向左浏览":"Previous project"} onClick={()=>move(-1)}><ArrowLeft size={21}/></button><button type="button" disabled={position.atEnd} aria-label={zh?"向右浏览":"Next project"} onClick={()=>move(1)}><ArrowRight size={21}/></button></div>
      </div>
      <div className="v9-project-grid v9-card-rail" ref={rail} tabIndex={0} role="region" aria-label={zh?"横向项目目录":"Scrollable project catalog"} onScroll={updatePosition} onKeyDown={keyNavigate} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onLostPointerCapture={pointerEnd} onPointerLeave={e=>{if(drag.current&&!drag.current.moved)pointerEnd(e);}} onClickCapture={e=>{if(suppressClick.current){suppressClick.current=false;if(!(e.target as Element).closest("a,summary,button")){e.preventDefault();e.stopPropagation();}}}}>
        {entries.map(entry=>{const fact=facts[entry.id],Icon=icons[fact.kind]??Network;return <article className="v9-rail-card" data-project={entry.id} data-category={entry.category} key={entry.id}>
          <ProductSignature project={entry.id}/>
          <div className="v9-rail-card-content"><span className="v9-rail-tag"><Icon size={15} aria-hidden="true"/>{fact.kindLabel}</span>
          <h3>{entry.name}</h3><p>{entry.summary[locale]}</p><span className="v9-rail-stage">{fact.maturity}</span>
          <div className="v9-rail-card-bottom"><div className="v9-rail-card-actions"><Link href={localePath(locale,entry.href)}>{t.view}<ArrowUpRight size={15} aria-hidden="true"/></Link><details className="v9-rail-details"><summary aria-label={(zh?"查看验证边界：":"Validation boundary: ")+entry.name}>•••</summary><div><strong>{fact.maturity}</strong><p><strong>{t.boundary}: </strong>{entry.boundary[locale]}</p></div></details></div></div></div>
        </article>;})}
      </div>
      <div className="v9-rail-footer"><span className="v9-rail-count" aria-live="polite">{String(position.index+1).padStart(2,"0")} / {String(entries.length).padStart(2,"0")}</span><div className="v9-rail-progress" role="progressbar" aria-label={zh?"浏览进度":"Browse progress"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(position.progress*100)}><span style={{width:`${Math.max(8,position.progress*100)}%`}}/></div><span className="v9-rail-hint"><Hand size={17} aria-hidden="true"/>{zh?"拖动或使用方向键探索":"Drag to explore"}</span><div className="v9-key-hint"><kbd>←</kbd><kbd>→</kbd><span>{zh?"或使用方向键":"or use arrow keys"}</span></div></div>
    </section>
  </div>;
}
