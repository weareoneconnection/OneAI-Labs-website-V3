"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ConnectionMark, MaturityMark } from "@/components/v10/Marks";
import { connections, connectionStatus, connectionStatusIds, getSystem, operating, stages } from "@/data/strategy/registry";
import { localePath, type Locale } from "@/lib/i18n";

const copy = {
  en: { title: "Seven systems, seven duties", intro: "Select a system to see what it does, what it must never do, and how each of its connections stands today.", never: "Its limit", links: "Its connections", to: "to", from: "from", open: "Open", person: "A person", personText: "Sets the goal and grants permission", all: "Every connection on record", allNote: "If a connection is not in this list, assume that it does not exist.", thFrom: "From", thTo: "To", thCarries: "Carries", thStatus: "Status", thBasis: "Basis", systems: "Platform systems" },
  zh: { title: "七个系统，七种职责", intro: "选择一个系统，查看它做什么、绝不能做什么，以及每条连接目前的状态。", never: "边界", links: "它的连接", to: "到", from: "来自", open: "进入", person: "人", personText: "设定目标并授予许可", all: "有记录的全部连接", allNote: "不在这张表中的连接，应视为不存在。", thFrom: "起点", thTo: "终点", thCarries: "传递内容", thStatus: "状态", thBasis: "依据", systems: "平台系统" }
} as const;

/** Edges of the drawing. Every one is also in the registry, which supplies its status. */
const drawn: Record<string, string> = {
  "oneai-core>theone": "M236 340H442",
  "theone>oneclaw": "M678 360H884",
  "theone>onemission": "M678 320H780V100H884",
  "theone>verifier": "M560 281V165",
  "theone>onefield": "M620 399V556H884",
  "oneclaw>onefield": "M1000 399V515",
  "onefield>oneforge": "M884 604H238",
  "oneforge>oneai-core": "M120 521V405"
};
const places: Record<string, string> = { "oneai-core": "core", theone: "one", oneclaw: "claw", onemission: "mission", verifier: "verifier", onefield: "field", oneforge: "forge" };

export function OperatingArchitecture({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [selected, setSelected] = useState("theone");
  const active = getSystem(selected);
  const duty = operating.find((item) => item.id === selected)!;
  const related = connections.filter((item) => item.from === selected || item.to === selected);
  return <section className="x-operating" id="current" aria-labelledby="x-operating-title">
    <div className="x-head"><div><p className="x-stage">{stages.current.label[locale]}</p><h2 id="x-operating-title">{t.title}</h2></div><p>{t.intro}</p></div>
    <div className="x-op-layout">
      <div className="x-op-stage" role="group" aria-label={t.systems}>
        <svg viewBox="0 0 1120 720" aria-hidden="true" focusable="false">
          <defs><marker id="x-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" /></marker></defs>
          <path className="x-op-person-line" d="M236 100H340V318H442" markerEnd="url(#x-arrow)" />
          {connections.filter((item) => drawn[`${item.from}>${item.to}`]).map((item) =>
            <path key={`${item.from}>${item.to}`} d={drawn[`${item.from}>${item.to}`]} data-connection={item.status} data-active={item.from === selected || item.to === selected} markerEnd="url(#x-arrow)" />)}
        </svg>
        <div className="x-op-person"><strong>{t.person}</strong><span>{t.personText}</span></div>
        {operating.map((item) => { const system = getSystem(item.id); return <button key={item.id} type="button" className={`x-op-node x-op-${places[item.id]}`} aria-pressed={selected === item.id} onClick={() => setSelected(item.id)}>
          <strong>{system.name[locale]}</strong><span>{system.role[locale]}</span>
        </button>; })}
      </div>
      <div className="x-op-panel" aria-live="polite">
        <MaturityMark value={active.maturity} locale={locale} />
        <h3>{active.name[locale]}</h3>
        <p>{duty.duty[locale]}</p>
        <p className="x-op-never"><strong>{t.never}</strong>{duty.never[locale]}</p>
        <h4>{t.links}</h4>
        <ul>{related.map((item) => { const out = item.from === selected; return <li key={item.from + item.to}>
          <span>{out ? t.to : t.from} {getSystem(out ? item.to : item.from).name[locale]}</span><ConnectionMark value={item.status} locale={locale} />
        </li>; })}</ul>
        {active.href && <Link className="x-link" href={localePath(locale, active.href)}>{t.open} {active.name[locale]}<ArrowUpRight size={17} aria-hidden="true" /></Link>}
      </div>
    </div>
    <dl className="x-key">{connectionStatusIds.map((id) => <div key={id}><dt><ConnectionMark value={id} locale={locale} /></dt><dd>{connectionStatus[id].meaning[locale]}</dd></div>)}</dl>
    <details className="x-ledger"><summary>{t.all}<span>{connections.length}</span></summary>
      <p>{t.allNote}</p>
      <div className="x-table" role="region" aria-label={t.all} tabIndex={0}><table>
        <thead><tr>{[t.thFrom, t.thTo, t.thCarries, t.thStatus, t.thBasis].map((head) => <th scope="col" key={head}>{head}</th>)}</tr></thead>
        <tbody>{connections.map((item) => <tr key={item.from + item.to}><th scope="row">{getSystem(item.from).name[locale]}</th><td>{getSystem(item.to).name[locale]}</td><td>{item.carries[locale]}</td><td><ConnectionMark value={item.status} locale={locale} /></td><td>{item.basis[locale]}</td></tr>)}</tbody>
      </table></div>
    </details>
  </section>;
}
