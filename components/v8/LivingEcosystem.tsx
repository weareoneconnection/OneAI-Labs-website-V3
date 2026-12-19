"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { localePath, type Locale } from "@/lib/i18n";
import type { StarMap } from "@/lib/omega";
import type { ViewId } from "@/data/strategy/omega";
import { LivingEnergyField } from "@/components/v8/LivingEnergyField";

/** The Ω architecture around the pearl. Views, systems, maturity and connections all come from the
 * strategic registry. Position expresses the family; only a drawn line stands for a connection, and
 * its style says how far that connection has come.
 */
const copy = {
  en: { eyebrow: "ONEAI LABS / Ω ARCHITECTURE", center: "ONEAI LABS", views: "Choose a view", select: "Select a system", open: "Explore", all: "Explore the complete atlas", relations: "Connections", none: "No connection on record." },
  zh: { eyebrow: "ONEAI LABS / Ω 架构", center: "ONEAI LABS", views: "选择视图", select: "选择系统", open: "了解", all: "探索完整技术图谱", relations: "连接状态", none: "没有连接记录。" }
} as const;

export function LivingEcosystem({ locale, map }: { locale: Locale; map: StarMap }) {
  const t = copy[locale];
  const [viewId, setViewId] = useState<ViewId>("overview");
  const view = map.views.find((item) => item.id === viewId) ?? map.views[0];
  const [selected, setSelected] = useState(view.nodes[0].id);
  const current = map.nodes[selected];
  const activeIndex = view.nodes.findIndex((node) => node.id === selected);
  const spot = view.nodes[activeIndex];
  const activeAngle = spot ? Math.atan2((spot.y - 50) * .82, spot.x - 50) : null;
  const place = (id: string) => view.nodes.find((node) => node.id === id)!;
  const links = view.links.filter((link) => link.from === selected || link.to === selected);
  function show(id: ViewId) {
    const next = map.views.find((item) => item.id === id) ?? map.views[0];
    setViewId(next.id);
    if (!next.nodes.some((node) => node.id === selected)) setSelected(next.nodes[0].id);
  }
  return <div className="v81-living" aria-label={t.eyebrow}>
    <div className="v81-living-top">
      <div><span className="v81-living-eyebrow"><Sparkles size={15} aria-hidden="true" />{t.eyebrow}</span><p aria-live="polite">{view.note}</p></div>
      <div className="om-views" role="group" aria-label={t.views}>{map.views.map((item) =>
        <button type="button" key={item.id} aria-pressed={item.id === view.id} onClick={() => show(item.id)}>{item.name}</button>)}</div>
    </div>
    <div className="v81-living-visual">
      <div className="v82-ambient-mist" aria-hidden="true" />
      <LivingEnergyField activeIndex={activeIndex >= 0 ? activeIndex : null} activeAngle={activeAngle} />
      <svg className="om-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        {links.map((link) => { const a = place(link.from), b = place(link.to);
          return <path key={`${view.id}${link.from}${link.to}`} data-connection={link.status} d={`M${a.x} ${a.y}Q${50 + (a.x + b.x - 100) * .3} ${50 + (a.y + b.y - 100) * .3} ${b.x} ${b.y}`} />; })}
      </svg>
      <div className="v81-living-center" aria-label={t.center}>
        <span className="v81-living-core" aria-hidden="true" />
        <span className="v83-energy-skin" aria-hidden="true" />
        <strong>OneAI</strong><small>LABS</small>
      </div>
      <div className="v81-living-nodes" role="group" aria-label={t.select}>
        {view.nodes.map((node, i) => { const item = map.nodes[node.id]; return <button type="button" key={node.id}
          className={"v81-living-node" + (node.id === selected ? " is-selected" : "")} data-maturity={item.maturity}
          style={{ "--node-x": `${node.x}%`, "--node-y": `${node.y}%`, "--float-delay": `${i * -.65}s` } as CSSProperties}
          aria-pressed={node.id === selected} onClick={() => setSelected(node.id)} onMouseEnter={() => setSelected(node.id)}>
          <span className="v81-living-node-dot" aria-hidden="true" /><span>{item.name}</span><small aria-hidden="true">{String(i+1).padStart(2,"0")}</small>
        </button>; })}
      </div>
    </div>
    <div className="v81-living-bottom om-bottom">
      <div className="v81-living-info" aria-live="polite" aria-atomic="true">
        <span className="v81-living-info-category">{current.className}<span className="x-mark" data-maturity={current.maturity}><i aria-hidden="true" />{current.maturityLabel}</span></span>
        <strong>{current.name}</strong>
        <p className="om-role">{current.role}</p>
        <p>{current.duty}</p>
        {current.href && (current.external
          ? <a href={current.href} target="_blank" rel="noopener noreferrer">{t.open} {current.name}<ArrowUpRight size={16} aria-hidden="true" /></a>
          : <Link href={localePath(locale, current.href)}>{t.open} {current.name}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}
      </div>
      <div className="om-relations">
        <h3>{t.relations}</h3>
        {current.relations.length ? <dl>{current.relations.map((group) => <div key={group.status}>
          <dt><span className="x-line" data-connection={group.status}><i aria-hidden="true" />{group.label}</span></dt>
          <dd>{group.systems.map((system) => system.name).join(locale === "zh" ? "、" : ", ")}</dd>
        </div>)}</dl> : <p>{t.none}</p>}
      </div>
      <Link className="v81-living-all" href={localePath(locale, "/ecosystem")}>{t.all}<ArrowUpRight size={19} aria-hidden="true" /></Link>
    </div>
  </div>;
}
