"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { ArchitectureSystem } from "@/lib/vision/load";

type System = ArchitectureSystem & { statusLabels: string[] };
const layers = [
  { en: "Operating layer", zh: "操作层", names: ["TheOne"] },
  { en: "Engine layer", zh: "引擎层", names: ["OneMind", "OneField", "OneGPU", "OneYi", "AI Recycle OS", "OneForge"] },
  { en: "Service layer", zh: "服务层", names: ["OneAI Core", "OneMission", "OneClaw", "OneAI Bot", "OneAI Digital Human", "OneHack"] },
  { en: "Industry layer", zh: "行业层", names: ["OneVideo", "OneAI Construction", "OneAI Trading OS"] }
];
const VERIFIER = "Independent Verifier";
const copy = {
  en: { never: "Must never", receives: "Receives", produces: "Produces", status: "Status", verifier: "Outside every layer", pick: "Select a system" },
  zh: { never: "绝不能", receives: "接收", produces: "产出", status: "状态", verifier: "位于各层之外", pick: "选择一个系统" }
} as const;

export function ArchitectureExplorer({ systems, locale }: { systems: System[]; locale: Locale }) {
  const [selected, setSelected] = useState("TheOne");
  const t = copy[locale];
  const current = systems.find((system) => system.name === selected) ?? systems[0];
  const button = (name: string) => <button key={name} type="button" aria-pressed={selected === name} onClick={() => setSelected(name)}>{name}</button>;
  return <div className="vp-explorer">
    <div className="vp-explorer-map" role="group" aria-label={t.pick}>
      <div className="vp-explorer-layers">
        {layers.map((layer) => <div key={layer.en} className="vp-explorer-layer"><span>{layer[locale]}</span><div>{layer.names.map(button)}</div></div>)}
      </div>
      <div className="vp-explorer-verifier"><span>{t.verifier}</span>{button(VERIFIER)}</div>
    </div>
    <div className="vp-explorer-detail" aria-live="polite">
      <p className="vp-explorer-status"><span className="vp-sr">{t.status}: </span>{current.statusLabels.join(" · ")}</p>
      <h3>{current.name}</h3>
      <p className="vp-explorer-lead">{current.responsibility}</p>
      <dl>
        <div><dt>{t.never}</dt><dd>{current.never}</dd></div>
        <div><dt>{t.receives}</dt><dd>{current.receives}</dd></div>
        <div><dt>{t.produces}</dt><dd>{current.produces}</dd></div>
      </dl>
    </div>
  </div>;
}
