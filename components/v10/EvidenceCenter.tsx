"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { MaturityMark } from "@/components/v10/Marks";
import { acceptance, evidenceClasses, evidenceClassIds, evidenceRecords, recordKinds, type EvidenceClass, type EvidenceRecord, type RecordKind } from "@/data/strategy/evidence";
import { getSystem } from "@/data/strategy/registry";
import { localePath, type Locale } from "@/lib/i18n";

export const kindLabels: Record<RecordKind, Record<Locale, string>> = {
  benchmark: { en: "Benchmark", zh: "基准测试" }, report: { en: "Technical record", zh: "技术记录" },
  negative: { en: "Negative result", zh: "负面结果" }, reproducibility: { en: "Reproducibility", zh: "可复现性" }
};
const copy = {
  en: { all: "All records", ladder: "Strength of evidence", system: "System", every: "Every system", count: (n: number) => `${n} ${n === 1 ? "record" : "records"}`, result: "Result", limits: "Limits", full: "Full record", none: "No record matches both choices.", missing: "Not recorded", private: "Private repository. Not published", noCommit: "Withheld with the repository", independent: "None. Nobody outside has repeated it", undated: "Date not recorded", page: "About", fields: { id: "Research ID", system: "Research system", date: "Date of result", status: "Evidence status", artifact: "Repository or public artifact", commit: "Commit", environment: "Experiment environment", hardware: "Hardware", model: "Model version", baseline: "Baseline", method: "Evaluation method", repro: "Can it be repeated?", independent: "Independent replication", question: "Research question", evidence: "Strength of evidence", version: "Project version", precision: "Precision policy", acceptance: "Acceptance" } },
  zh: { all: "全部记录", ladder: "证据强度", system: "系统", every: "全部系统", count: (n: number) => `${n} 条记录`, result: "结果", limits: "限制", full: "完整记录", none: "没有同时符合两个条件的记录。", missing: "未记录", private: "私有代码仓库，未公开", noCommit: "随代码仓库一并保留", independent: "无，尚无外部人员复现", undated: "日期未记录", page: "了解", fields: { id: "研究编号", system: "研究系统", date: "结果日期", status: "证据状态", artifact: "代码仓库或公开材料", commit: "提交版本", environment: "实验环境", hardware: "硬件", model: "模型版本", baseline: "对照基线", method: "评估方法", repro: "能否复现", independent: "独立复现", question: "研究问题", evidence: "证据强度", version: "项目版本", precision: "精度策略", acceptance: "验收状态" } }
} as const;

function formatDate(date: string | null, locale: Locale) {
  if (!date) return copy[locale].undated;
  const [y, m, d] = date.split("-").map(Number);
  if (locale === "zh") return `${y} 年 ${m} 月${d ? ` ${d} 日` : ""}`;
  return new Intl.DateTimeFormat("en-GB", { year: "numeric", month: "long", day: d ? "numeric" : undefined, timeZone: "UTC" }).format(new Date(Date.UTC(y, m - 1, d || 1)));
}

function Record_({ record, locale, open }: { record: EvidenceRecord; locale: Locale; open: boolean }) {
  const t = copy[locale], f = t.fields, name = getSystem(record.system).name[locale];
  const rows: [string, React.ReactNode][] = [
    [f.id, record.id], [f.system, name], [f.question, record.question[locale]], [f.evidence, evidenceClasses[record.evidence].label[locale]], [f.date, formatDate(record.date, locale)], [f.status, <MaturityMark key="m" value={record.status} locale={locale} />],
    [f.artifact, record.artifact ? <a key="a" href={record.artifact.href} target="_blank" rel="noopener noreferrer">{record.artifact.label[locale]}<ArrowUpRight size={15} aria-hidden="true" /></a> : t.private],
    [f.version, record.version ?? t.missing], [f.commit, record.commit ? <code key="c">{record.commit}</code> : t.noCommit],
    [f.environment, record.environment?.[locale] ?? t.missing], [f.hardware, record.hardware?.[locale] ?? t.missing], [f.model, record.model?.[locale] ?? t.missing],
    [f.precision, record.precision?.[locale] ?? t.missing], [f.baseline, record.baseline?.[locale] ?? t.missing], [f.method, record.method[locale]], [f.repro, record.reproducibility[locale]], [f.independent, t.independent], [f.acceptance, acceptance[record.acceptance][locale]]
  ];
  return <article className="ev-record" id={record.id} data-kind={record.kind}>
    <header><p>{kindLabels[record.kind][locale]}</p><p>{name}</p><p>{evidenceClasses[record.evidence].label[locale]}</p><p>{formatDate(record.date, locale)}</p></header>
    <div className="ev-main">
      <h3>{record.title[locale]}</h3><p>{record.abstract[locale]}</p>
      <dl className="ev-find"><div><dt>{t.result}</dt><dd>{record.results[locale]}</dd></div><div><dt>{t.limits}</dt><dd>{record.limitations[locale]}</dd></div></dl>
      <details open={open || undefined}><summary>{t.full}</summary><dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <Link className="x-link" href={localePath(locale, record.page)}>{t.page} {name}</Link></details>
    </div>
  </article>;
}

export function EvidenceCenter({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [kind, setKind] = useState<RecordKind | "all">("all"), [system, setSystem] = useState("all"), [strength, setStrength] = useState<EvidenceClass | "all">("all"), [target, setTarget] = useState("");
  // A link such as #OAL-GPU-01 opens that record.
  useEffect(() => { const read = () => { const id = decodeURIComponent(window.location.hash.slice(1)); setTarget(id); if (evidenceRecords.some((record) => record.id === id)) { setKind("all"); setSystem("all"); setStrength("all"); } }; read(); window.addEventListener("hashchange", read); return () => window.removeEventListener("hashchange", read); }, []);
  useEffect(() => { if (target) document.getElementById(target)?.scrollIntoView(); }, [target]);
  const systems = useMemo(() => [...new Set(evidenceRecords.map((record) => record.system))], []);
  const shown = evidenceRecords.filter((record) => (kind === "all" || record.kind === kind) && (system === "all" || record.system === system) && (strength === "all" || record.evidence === strength));
  return <>
    <div className="ev-ladder"><h3 id="ev-ladder">{t.ladder}</h3>
      <div role="group" aria-labelledby="ev-ladder">{evidenceClassIds.map((id) => { const count = evidenceRecords.filter((record) => record.evidence === id).length; return <button key={id} type="button" disabled={!count} aria-pressed={strength === id} onClick={() => setStrength((value) => value === id ? "all" : id)}>
        <b>{count}</b><strong>{evidenceClasses[id].label[locale]}</strong><span>{evidenceClasses[id].meaning[locale]}</span></button>; })}</div></div>
    <div className="ev-filter">
      <div role="group" aria-label={t.all}>{(["all", ...recordKinds] as const).map((id) => <button key={id} type="button" aria-pressed={kind === id} onClick={() => setKind(id)}>{id === "all" ? t.all : kindLabels[id][locale]}</button>)}</div>
      <label>{t.system}<select value={system} onChange={(event) => setSystem(event.target.value)}><option value="all">{t.every}</option>{systems.map((id) => <option key={id} value={id}>{getSystem(id).name[locale]}</option>)}</select></label>
      <p role="status">{t.count(shown.length)}</p>
    </div>
    {shown.length ? <div className="ev-list">{shown.map((record) => <Record_ key={record.id} record={record} locale={locale} open={target === record.id} />)}</div> : <p className="ev-none">{t.none}</p>}
  </>;
}
