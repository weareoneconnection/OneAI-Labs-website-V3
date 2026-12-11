"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowRight, Cpu, BrainCircuit, Workflow, ShieldCheck } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { architecturePillars, type PillarId } from "@/data/v6-architecture";
import { localePath, type Locale } from "@/lib/i18n";

const icons = {
  intelligence: Cpu,
  governance: BrainCircuit,
  execution: Workflow,
  trust: ShieldCheck
} as const;

const words = {
  en: {
    eyebrow: "SYSTEM ARCHITECTURE / 01—04",
    description: "One operating loop. Distinct responsibilities.",
    explore: "Explore this layer",
    qualification: "Architecture describes responsibilities, not a claim that every integration is in production."
  },
  zh: {
    eyebrow: "系统架构 / 01—04",
    description: "一个运行闭环，清晰的职责边界。",
    explore: "了解这一层",
    qualification: "架构图说明系统职责，不代表所有集成都已投入生产。"
  }
};

export function ArchitectureExplorer({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<PillarId>("governance");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = architecturePillars.findIndex((item) => item.id === active);
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % architecturePillars.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index + architecturePillars.length - 1) % architecturePillars.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = architecturePillars.length - 1;
    else return;
    event.preventDefault();
    setActive(architecturePillars[next].id);
    tabRefs.current[next]?.focus();
  }
  const selected = architecturePillars.find((item) => item.id === active) ?? architecturePillars[1];
  const t = words[locale];

  return (
    <div className="v6-architecture" aria-label={locale === "zh" ? "OneAI Labs 核心架构" : "OneAI Labs core architecture"}>
      <div className="v6-architecture-head">
        <span>{t.eyebrow}</span>
        <span className="v6-orbit-indicator" aria-hidden="true"><i /> <i /> <i /></span>
      </div>
      <p className="v6-machine-caption">{t.description}</p>
      <div className="v6-architecture-grid" role="tablist" aria-label={t.description} onKeyDown={onTabKeyDown}>
        {architecturePillars.map((pillar, index) => {
          const Icon = icons[pillar.id];
          const chosen = pillar.id === active;
          return (
            <button
              type="button"
              role="tab"
              ref={(node) => { tabRefs.current[index] = node; }}
              tabIndex={chosen ? 0 : -1}
              key={pillar.id}
              id={"v6-pill-" + pillar.id}
              aria-selected={chosen}
              aria-controls="v6-pillar-panel"
              onClick={() => setActive(pillar.id)}
              className={"v6-architecture-node " + (chosen ? "is-active" : "")}
            >
              <span className="v6-node-top"><span>{pillar.number} / 04</span><Icon size={19} strokeWidth={1.5} aria-hidden="true"/></span>
              <strong>{pillar.name[locale]}</strong>
              <span className="v6-node-phrase">{pillar.phrase[locale]}</span>
              <span className="v6-node-systems">{pillar.systems[0]} <span aria-hidden="true">·</span> {pillar.systems[1]}</span>
            </button>
          );
        })}
      </div>
      <div
        id="v6-pillar-panel"
        role="tabpanel"
        aria-labelledby={"v6-pill-" + active}
        className="v6-architecture-detail"
      >
        <div>
          <span className="v6-architecture-detail-tag">{selected.number} / {selected.name[locale]}</span>
          <p>{selected.explanation[locale]}</p>
        </div>
        <Link
          href={localePath(locale, selected.detailHref)}
          className="v6-architecture-link"
          aria-label={selected.name[locale] + " — " + t.explore}
        >
          <span>{t.explore}</span><ArrowUpRight size={18} aria-hidden="true"/>
        </Link>
      </div>
      <div className="v6-machine-foot">
        <span>{t.qualification}</span>
        <Link href={localePath(locale, "/platform")} aria-label={locale === "zh" ? "查看完整平台架构" : "Read full platform architecture"}>
          <ArrowRight size={17} aria-hidden="true"/>
        </Link>
      </div>
    </div>
  );
}
