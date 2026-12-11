"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, CircleDot, Sparkles } from "lucide-react";
import { ecosystemEntries, type EcosystemEntry } from "@/data/ecosystem";
import { localePath, type Locale } from "@/lib/i18n";
import { LivingEnergyField } from "@/components/v8/LivingEnergyField";

/** Hand-composed selection for a visually calm editorial homepage.
 * All content, maturity boundaries and links come from the shared registry.
 * Nearby nodes express brand membership, NOT verified system integrations.
 */
const featuredIds = [
  "onemission", "oneforge", "oneclaw", "oneai-core",
  "theone", "oneai-bot", "onevideo", "oneai-trading",
  "onehack", "ai-recycle", "onefield", "onemind"
] as const;
// Carefully spaced around the pearl centerpiece; not a literal orbital diagram.
const position: Record<(typeof featuredIds)[number], {x: string; y: string}> = {
  "onemission": {x:"35%",y:"9%"},
  "oneforge": {x:"65%",y:"9%"},
  "oneai-core": {x:"14%",y:"22%"},
  "oneclaw": {x:"14%",y:"40%"},
  "onefield": {x:"14%",y:"60%"},
  "onemind": {x:"14%",y:"80%"},
  "theone": {x:"86%",y:"22%"},
  "oneai-bot": {x:"86%",y:"40%"},
  "onevideo": {x:"86%",y:"60%"},
  "oneai-trading": {x:"86%",y:"80%"},
  "onehack": {x:"37%",y:"91%"},
  "ai-recycle": {x:"63%",y:"91%"}
};
const copy={
  en:{
    eyebrow:"ONEAI LABS / LIVING ECOSYSTEM",
    summary:"One center. Multiple frontiers.",
    description:"Explore a constellation of products, platforms and independent research. Proximity expresses the OneAI Labs family, not technical integration.",
    center:"ONEAI LABS", select:"Select a system", explore:"Explore system", all:"Explore the complete atlas",
    category:"Identity", boundary:"Validation boundary"
  },
  zh:{
    eyebrow:"ONEAI LABS / 智能生态",
    summary:"一个核心，多元前沿。",
    description:"探索围绕 OneAI Labs 的产品、平台与独立研究。环绕关系代表品牌体系，不代表已经完成技术集成。",
    center:"ONEAI LABS", select:"选择系统", explore:"探索项目", all:"探索完整技术图谱",
    category:"项目定位", boundary:"验证边界"
  }
} as const;
const nodes = featuredIds.map(id=>ecosystemEntries.find(entry=>entry.id===id)).filter((entry):entry is EcosystemEntry=>Boolean(entry));

export function LivingEcosystem({locale}:{locale:Locale}){
  const [selected,setSelected]=useState<string|null>(null);
  const t=copy[locale];
  const current=nodes.find(x=>x.id===selected);
  const activeIndex=nodes.findIndex(x=>x.id===selected);
  const spot=selected ? position[selected as keyof typeof position] : null;
  const activeAngle=spot ? Math.atan2((parseFloat(spot.y)-50)*.82,parseFloat(spot.x)-50) : null;
  return <div className="v81-living" aria-label={t.eyebrow}>
    <div className="v81-living-top">
      <div><span className="v81-living-eyebrow"><Sparkles size={15} aria-hidden="true"/>{t.eyebrow}</span><p>{t.description}</p></div>
      <span className="v81-living-count">{String(nodes.length).padStart(2,"0")} <small>SELECTED FRONTIERS</small></span>
    </div>
    <div className="v81-living-visual">
      <div className="v82-ambient-mist" aria-hidden="true"/>
      <LivingEnergyField activeIndex={activeIndex >= 0 ? activeIndex : null} activeAngle={activeAngle} />
      <div className="v81-living-center" aria-label={t.center}>
        <span className="v81-living-core" aria-hidden="true"/>
        <span className="v83-energy-skin" aria-hidden="true"/>
        <strong>OneAI</strong><small>LABS</small>
      </div>
      <div className="v81-living-nodes" role="group" aria-label={t.select}>
        {nodes.map((entry,i)=><button type="button" key={entry.id}
          className={"v81-living-node v81-type-"+entry.category+(entry.id===selected?" is-selected":"")}
          style={{"--node-x":position[entry.id as keyof typeof position].x,"--node-y":position[entry.id as keyof typeof position].y,"--float-delay":`${i * -.65}s`} as CSSProperties}
          aria-pressed={entry.id===selected} onClick={()=>setSelected(entry.id)}
          onMouseEnter={()=>setSelected(entry.id)}>
          <span className="v81-living-node-dot" aria-hidden="true"/>
          <span>{entry.name}</span><small>{String(i+1).padStart(2,"0")}</small>
        </button>)}
      </div>
    </div>
    <div className="v81-living-bottom">
      <div className="v81-living-info" aria-live="polite" aria-atomic="true">
        {current ? <>
          <span className="v81-living-info-category"><CircleDot size={13} aria-hidden="true"/>{t.category} / {current.stage[locale]}</span>
          <strong>{current.name}</strong>
          <p>{current.summary[locale]}</p>
          <small>{t.boundary}: {current.boundary[locale]}</small>
          <Link href={localePath(locale,current.href)}>{t.explore}<ArrowUpRight size={16} aria-hidden="true"/></Link>
        </> : <><span className="v81-living-info-category">ONEAI / ECOSYSTEM</span><strong>{t.summary}</strong><p>{locale==="zh"?"点击外围节点，查看当前产品或研究方向。":"Select a surrounding node to discover a product or research direction."}</p></>}
      </div>
      <Link className="v81-living-all" href={localePath(locale,"/ecosystem")}>{t.all}<ArrowUpRight size={19} aria-hidden="true"/></Link>
    </div>
  </div>;
}
