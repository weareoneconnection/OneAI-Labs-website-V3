"use client";

import Link from "next/link";
import { useState } from "react";
import { MaturityMark } from "@/components/v10/Marks";
import { accuracyTest, drafts, evolution, modes } from "@/data/strategy/onegpu";
import { localePath, type Locale } from "@/lib/i18n";

const copy = {
  en: {
    a: "Track A. V112 Production Inference", aText: "Serving an open model on one trusted Apple computer. Production is the aim of this track and not its status: hardware and operations approval are still open.",
    modes: "Choose a mode", labels: { speed: "Speed", accuracy: "Accuracy", context: "Context length", concurrency: "Requests together", device: "State of the computer", cache: "Cache precision", statistics: "How it was counted" },
    warn: "These modes were measured in separate tests. Compare speeds only with the reference named beside them.",
    over: "Points outside the accuracy limit", overText: "The one test that every setting here shares: 656 points over 41 prompts, against 32-bit arithmetic. Exact mode supplies the reference, so it has no bar.", of: (n: number) => `${n} of 656`,
    b: "Track B. Universal Compute & Graphics Research", bText: "Six drafts, V113 to V118, build on one another. None is merged. Every result came from an ordinary processor, so none of them describes a GPU.",
    built: "Built", result: "Result on a CPU", open: "Still open",
    line: "Where the line leads", lineText: "Each step waits for evidence from the one before it.", evidence: "Read the records"
  },
  zh: {
    a: "轨道 A：V112 生产推理", aText: "在一台受信任的 Apple 电脑上提供开放模型服务。“生产”是这条轨道的目标，而不是现状：硬件与运营批准仍未完成。",
    modes: "选择模式", labels: { speed: "速度", accuracy: "精度", context: "上下文长度", concurrency: "并发请求", device: "电脑状态", cache: "缓存精度", statistics: "统计方式" },
    warn: "这些模式在不同的测试中测得，速度只能与各自写明的参照比较。",
    over: "超出精度界限的检查点", overText: "这是所有设置共用的唯一一项测试：41 个提示词、656 个检查点，以 32 位运算为参照。精确模式提供参照，因此不列入图中。", of: (n: number) => `656 个中有 ${n} 个`,
    b: "轨道 B：通用计算与图形研究", bText: "从 V113 到 V118，六个草案逐级相叠，均未合并。所有结果都来自普通处理器，因此不能说明在 GPU 上的表现。",
    built: "建造内容", result: "CPU 上的结果", open: "尚待完成",
    line: "这条路线通往何处", lineText: "每一步都要等待前一步的证据。", evidence: "查阅记录"
  }
} as const;
const fields = ["speed", "accuracy", "context", "concurrency", "device", "cache", "statistics"] as const;

/** Both tracks on one page, kept apart on purpose: what serves today, and what is only a draft. */
export function OneGpuTracks({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [selected, setSelected] = useState(modes[0].id);
  const mode = modes.find((item) => item.id === selected) ?? modes[0];
  return <>
    <section className="gt-a" id="track-a" aria-labelledby="gt-a">
      <div className="pd-head"><h2 id="gt-a">{t.a}</h2><p>{t.aText}</p></div>
      <div className="gt-modes">
        <div role="group" aria-label={t.modes}>{modes.map((item) => <button key={item.id} type="button" aria-pressed={item.id === mode.id} onClick={() => setSelected(item.id)}>{item.name}</button>)}</div>
        <div className="gt-mode" aria-live="polite">
          <h3>{mode.name}</h3><p>{mode.use[locale]}</p>
          <p className="gt-state">{mode.state.maturity && <MaturityMark value={mode.state.maturity} locale={locale} />}<span>{mode.state.text[locale]}</span></p>
          <dl>{fields.map((field) => <div key={field}><dt>{t.labels[field]}</dt><dd>{mode[field][locale]}</dd></div>)}</dl>
        </div>
      </div>
      <p className="pd-table-note">{t.warn}</p>
      <div className="gt-over"><div><h3>{t.over}</h3><p>{t.overText}</p></div>
        <dl>{accuracyTest.over.map(([id, count]) => <div key={id}><dt>{modes.find((item) => item.id === id)!.name}</dt><dd><i aria-hidden="true" style={{ width: `${Math.max(count / accuracyTest.points * 100, .3)}%` }} /><span>{t.of(count)}</span></dd></div>)}</dl></div>
    </section>
    <section className="gt-b" id="track-b" aria-labelledby="gt-b">
      <div className="pd-head"><h2 id="gt-b">{t.b}</h2><p>{t.bText}</p></div>
      <ol className="gt-drafts">{drafts.map((item) => <li key={item.version}>
        <h3><span>{item.version}</span>{item.name[locale]}</h3>
        <dl><div><dt>{t.built}</dt><dd>{item.built[locale]}</dd></div><div><dt>{t.result}</dt><dd>{item.result[locale]}</dd></div><div><dt>{t.open}</dt><dd>{item.open[locale]}</dd></div></dl>
      </li>)}</ol>
      <div className="gt-line"><div><h3>{t.line}</h3><p>{t.lineText}</p></div>
        <ol>{evolution.map((step) => <li key={step.name.en}><strong>{step.name[locale]}</strong><span>{step.text[locale]}</span><MaturityMark value={step.maturity} locale={locale} /></li>)}</ol></div>
      <Link className="gt-link" href={`${localePath(locale, "/research/evidence")}#OAL-GPU-08`}>{t.evidence}</Link>
    </section>
  </>;
}
