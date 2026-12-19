import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { PlainAnswers } from "@/components/insights/PlainAnswers";
import { SystemRecord } from "@/components/omega/SystemRecord";
import { ProductSignature } from "@/components/v9/ProductSignature";
import { dossiers, statusLabels, type DossierId, type Status, type Step } from "@/data/dossiers";
import { getEcosystemEntry } from "@/data/ecosystem";
import { site } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";

const ui = {
  en: { date: "Checked against the project records on 18 December 2026.", evidence: "Research evidence", open: "Open OneForge", research: "All research", ecosystem: "See the ecosystem" },
  zh: { date: "内容已于 2026 年 12 月 18 日对照项目记录核实。", evidence: "研究证据", open: "打开 OneForge", research: "全部研究", ecosystem: "查看生态体系" }
} as const;

function StatusMark({ status, locale }: { status: Status; locale: Locale }) {
  return <span className={`pd-status pd-status-${status}`}><i aria-hidden="true" />{statusLabels[status][locale]}</span>;
}

function FlowStep({ step }: { step: Step }) {
  return <div className={`pd-step pd-step-${step.tone ?? "plain"}`}><strong>{step.title}</strong><span>{step.text}</span></div>;
}

/** `figure` follows the process; `context` follows the evidence. Both are optional. */
export function ProductDossier({ id, locale, figure, context }: { id: DossierId; locale: Locale; figure?: ReactNode; context?: ReactNode }) {
  const t = dossiers[id][locale], labels = ui[locale];
  const name = getEcosystemEntry(id)?.name ?? id;
  return <article className={`pd pd-${id} pd-${locale}`}>
    <header className="pd-hero">
      <div className="pd-hero-copy">
        <p className="pd-name">{name}<span>{t.eyebrow}</span></p>
        <h1>{t.title.split("\n").map((line) => <span key={line}>{line} </span>)}</h1>
        <p className="pd-intro">{t.intro}</p>
        <p className="pd-state">{t.state}</p>
      </div>
      <div className="pd-art" aria-hidden="true"><ProductSignature project={id} /></div>
    </header>

    {(id === "onegpu" || id === "onemind" || id === "oneforge") && <PlainAnswers id={id} locale={locale} />}

    <section className="pd-flow" aria-labelledby="pd-flow">
      <div className="pd-head"><h2 id="pd-flow">{t.flow.title}</h2><p>{t.flow.body}</p></div>
      <ol className="pd-steps">{t.flow.steps.map((step, i) => <li key={i}>
        {"title" in step ? <FlowStep step={step} /> : <div className="pd-pair">{step.map((part) => <FlowStep key={part.title} step={part} />)}</div>}
      </li>)}</ol>
      <p className="pd-flow-note">{t.flow.note}</p>
    </section>

    {figure}

    {t.layers && <section className="pd-layers" aria-labelledby="pd-layers">
      <div className="pd-head"><h2 id="pd-layers">{t.layers.title}</h2><p>{t.layers.body}</p></div>
      <ol>{t.layers.items.map((layer) => <li key={layer.name} data-status={layer.status}>
        <strong>{layer.name}</strong><span>{layer.text}</span><StatusMark status={layer.status} locale={locale} />
      </li>)}</ol>
    </section>}

    <section className="pd-abilities" aria-labelledby="pd-abilities">
      <h2 id="pd-abilities">{t.abilities.title}</h2>
      <ul>{t.abilities.items.map((item) => <li key={item.name}>
        <h3>{item.name}</h3><p>{item.text}</p><StatusMark status={item.status} locale={locale} />
      </li>)}</ul>
    </section>

    <section className="pd-evidence" aria-labelledby="pd-evidence">
      <div className="pd-head"><h2 id="pd-evidence">{t.evidence.title}</h2><p>{t.evidence.body}</p></div>
      {t.evidence.table && <>
        <div className="pd-table" role="region" aria-label={t.evidence.title} tabIndex={0}><table>
          <thead><tr>{t.evidence.table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
          <tbody>{t.evidence.table.rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => i ? <td key={i}>{cell}</td> : <th key={i} scope="row">{cell}</th>)}</tr>)}</tbody>
        </table></div>
        <p className="pd-table-note">{t.evidence.table.note}</p>
      </>}
      <dl>{t.evidence.items.map((item) => <div key={item.result}><dt>{item.result}</dt><dd>{item.text}</dd></div>)}</dl>
    </section>

    {context}

    <SystemRecord id={id} locale={locale} />

    <section className="pd-limits" aria-labelledby="pd-limits">
      <div><h2 id="pd-limits">{t.limits.title}</h2><p>{t.limits.next}</p></div>
      <div>
        <ul>{t.limits.items.map((item) => <li key={item}>{item}</li>)}</ul>
        <nav aria-label={name}>
          <Link className="pd-primary" href={localePath(locale, "/contact") + (id === "oneforge" ? "" : "?intent=research")}>{t.contact}<ArrowUpRight size={17} aria-hidden="true" /></Link>
          {id === "oneforge" && <a href={site.forgeUrl} target="_blank" rel="noopener noreferrer">{labels.open}</a>}
          <Link href={localePath(locale, "/research/evidence")}>{labels.evidence}</Link>
          <Link href={localePath(locale, "/research")}>{labels.research}</Link>
          <Link href={localePath(locale, "/ecosystem")}>{labels.ecosystem}</Link>
        </nav>
        <p className="pd-date">{id !== "onehack" ? labels.date.replace("18", "19") : labels.date}</p>
      </div>
    </section>
  </article>;
}
