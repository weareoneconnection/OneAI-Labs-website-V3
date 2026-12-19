"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, LayoutGrid, Layers3, List, Network, Orbit, Search, ShieldCheck } from "lucide-react";
import type { RailFacts } from "@/components/v9/V9ActionAndAtlas";
import { ecosystemEntries } from "@/data/ecosystem";
import type { Portfolio } from "@/data/strategy/omega";
import { localePath, type Locale } from "@/lib/i18n";

type Filter = "all" | Portfolio;
const categories: { id: Filter; en: string; zh: string }[] = [
  { id: "all", en: "All systems", zh: "全部系统" },
  { id: "flagship", en: "Flagship", zh: "旗舰产品" },
  { id: "engine", en: "Engines", zh: "基础引擎" },
  { id: "service", en: "Services", zh: "运行服务" },
  { id: "industry", en: "Industries", zh: "产业应用" }
];
const copy = {
  en: {
    kicker:"ONEAI / INTELLIGENCE ATLAS",
    search:"Find a system",
    open:"Explore system", evidence:"Inspect evidence", boundary:"Validation boundary", stage:"Maturity",
    disclaimer:"An editorial map of independent systems. Spatial proximity does not imply technical integration or a live production connection.",
    empty:"No matching systems.", count:"systems", atlas:"Explore the intelligence universe", detail:"System profile", galaxy:"Constellation", list:"Directory", view:"Atlas view"
  },
  zh: {
    kicker:"ONEAI / 智能技术图谱",
    search:"搜索系统",
    open:"探索系统", evidence:"查看证据", boundary:"验证边界", stage:"成熟度",
    disclaimer:"这是独立系统的品牌探索图谱。节点靠近或同组不代表已完成技术集成，也不代表已经生产上线。",
    empty:"没有匹配的系统。", count:"个系统", atlas:"探索智能技术宇宙", detail:"系统详情", galaxy:"星系视图", list:"目录视图", view:"图谱视图"
  }
} as const;

/** An accessible read-only atlas: no claimed live service relationships. */
export function IntelligenceAtlas({ locale, facts }: { locale: Locale; facts: RailFacts }) {
  const [category, setCategory] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("theone");
  const [view, setView] = useState<"galaxy"|"directory">("galaxy");
  const t = copy[locale];
  const visible = useMemo(() => ecosystemEntries.filter(item =>
    (category === "all" || facts[item.id].kind === category) &&
    [item.name, item.summary.en, item.summary.zh].join(" ").toLowerCase().includes(search.toLowerCase().trim())
  ), [category, search, facts]);
  const active = visible.find(x => x.id === selected) ?? visible[0];

  return <div className="v8-atlas" aria-label={t.atlas}>
    <div className="v8-atlas-top">
      <div><span className="v8-atlas-kicker"><Orbit size={15} aria-hidden="true"/>{t.kicker}</span><p>{t.disclaimer}</p></div>
      <div className="v8-atlas-total"><strong>{String(visible.length).padStart(2, "0")}</strong><small>{t.count}</small></div>
    </div>
    <div className="v8-atlas-controls">
      <div className="v8-atlas-filters" role="group" aria-label={locale === "zh" ? "系统分类" : "System category"}>
        {categories.map(c => <button type="button" key={c.id} aria-pressed={category===c.id} className={category===c.id?"is-active":undefined} onClick={()=>setCategory(c.id)}>{c[locale]}</button>)}
      </div>
      <div className="v81-atlas-right-controls"><div className="v81-atlas-view" role="group" aria-label={t.view}><button type="button" aria-pressed={view==="galaxy"} className={view==="galaxy"?"is-active":undefined} onClick={()=>setView("galaxy")}><LayoutGrid size={15} aria-hidden="true"/>{t.galaxy}</button><button type="button" aria-pressed={view==="directory"} className={view==="directory"?"is-active":undefined} onClick={()=>setView("directory")}><List size={15} aria-hidden="true"/>{t.list}</button></div>
      <label className="v8-atlas-search"><Search size={17} aria-hidden="true"/><span className="sr-only">{t.search}</span><input type="search" placeholder={t.search} value={search} onChange={e=>setSearch(e.target.value)} /></label></div>
    </div>
    <div className="v8-atlas-stage">
      <div className={"v8-atlas-map v81-atlas-map-"+view} role="group" aria-label={t.atlas}>
        <div className="v8-atlas-orbit v8-atlas-orbit-a" aria-hidden="true"/>
        <div className="v8-atlas-orbit v8-atlas-orbit-b" aria-hidden="true"/>
        <div className="v8-atlas-wordmark" aria-hidden="true">ONEAI <span>LABS</span></div>
        <div className="v8-atlas-node-grid">
          {visible.length===0 && <p className="v8-atlas-empty">{t.empty}</p>}
          {visible.map((item,i)=><button type="button" key={item.id}
            className={"v8-atlas-node v8-atlas-node-"+item.category+(active?.id===item.id?" is-selected":"")}
            aria-pressed={active?.id===item.id} onClick={()=>setSelected(item.id)}>
              <span className="v8-node-number">{String(i+1).padStart(2,"0")}</span><strong>{item.name}</strong>
              <small>{facts[item.id].kindLabel}</small>
            </button>)}
        </div>
      </div>
      <aside className="v8-atlas-detail" aria-label={t.detail}>
        {active ? <>
          <span className="v8-atlas-detail-label"><Network size={16} aria-hidden="true"/>{t.detail}</span>
          <h3>{active.name}</h3><p className="v8-atlas-description">{active.summary[locale]}</p>
          <div className="v8-atlas-fact"><span><Layers3 size={15} aria-hidden="true"/>{t.stage}</span><strong>{facts[active.id].maturity}</strong></div>
          <div className="v8-atlas-fact"><span><ShieldCheck size={15} aria-hidden="true"/>{t.boundary}</span><p>{active.boundary[locale]}</p></div>
          <div className="v8-atlas-detail-links"><Link href={localePath(locale,active.href)}>{t.open}<ArrowUpRight size={18} aria-hidden="true"/></Link>
          {active.evidenceHref && <Link href={localePath(locale,active.evidenceHref)}>{t.evidence}<ArrowUpRight size={18} aria-hidden="true"/></Link>}</div>
        </> : <p>{t.empty}</p>}
      </aside>
    </div>
  </div>;
}
