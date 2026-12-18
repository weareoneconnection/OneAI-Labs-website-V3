"use client";

import { useMemo, useState } from "react";
import { BITS, STATES, gray, landscape, search } from "@/lib/oneyi-demo";
import type { Locale } from "@/lib/i18n";

const MAX = 28;
const copy = {
  en: { title: "Watch a search decide", body: "Each square is one of 256 settings, made of eight yes-or-no choices. Neighbours differ by one choice. The search sees nothing until it measures, and then uses what it learned to pick the next square.", budget: "Measurements", next: "Give it another problem", reveal: "Show the answer", hide: "Hide the answer", measured: (n: number) => `${n} of ${STATES} measured`, rank: (n: number) => n === 1 ? "Found the best setting" : `Best so far ranks ${n} of ${STATES}`, start: "Fixed start", explore: "Exploring", exploit: "Exploiting", truth: "True best", low: "Lower cost", high: "Higher cost", note: "A teaching model that runs in your browser on an invented problem. It uses the same kind of method as OneYi, not its code, and these numbers are not OneYi results.", grid: "Map of 256 settings", last: "Latest choice" },
  zh: { title: "观察搜索如何做决定", body: "每个方格是 256 种配置中的一种，由八个是非选择组成，相邻方格只差一个选择。搜索在测量之前什么也看不到，测量之后才利用所学挑选下一格。", budget: "测量次数", next: "换一个问题", reveal: "显示答案", hide: "隐藏答案", measured: (n: number) => `已测量 ${n} / ${STATES}`, rank: (n: number) => n === 1 ? "已找到最优配置" : `目前最好的排在第 ${n} / ${STATES} 位`, start: "固定起点", explore: "探索", exploit: "利用", truth: "真实最优", low: "成本较低", high: "成本较高", note: "这是在你的浏览器中运行的教学模型，所解的是虚构问题。它采用与 OneYi 同类的方法，但不是 OneYi 的代码，这些数字也不是 OneYi 的结果。", grid: "256 种配置的地图", last: "最近一次选择" }
} as const;

// Low cost is dark: the eye should go to the good settings.
const shade = (cost: number) => `color-mix(in oklab, #7d2213 ${Math.round((1 - cost) * 100)}%, #f3ddd2)`;

export function OneYiField({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [seed, setSeed] = useState(9), [budget, setBudget] = useState(14), [revealed, setRevealed] = useState(false);
  const field = useMemo(() => landscape(seed), [seed]);
  const path = useMemo(() => search(field.cost, MAX, seed), [field, seed]);
  const shown = path.slice(0, budget), order = new Map(shown.map((step, i) => [step.state, i]));
  const best = Math.min(...shown.map((step) => field.rank[step.state])), last = shown[shown.length - 1];
  const bits = Array.from({ length: BITS }, (_, i) => (last.state >> (BITS - 1 - i)) & 1);
  const count = (reason: string) => shown.filter((step) => step.reason === reason).length;
  return <section className="oy-field" aria-labelledby="oy-field-title">
    <div className="oy-copy">
      <h2 id="oy-field-title">{t.title}</h2><p>{t.body}</p>
      <label htmlFor="oy-budget">{t.budget}<output htmlFor="oy-budget">{budget}</output></label>
      <input id="oy-budget" type="range" min={5} max={MAX} value={budget} onChange={(event) => setBudget(Number(event.target.value))} />
      <div className="oy-buttons">
        <button type="button" onClick={() => setSeed((value) => value % 40 + 1)}>{t.next}</button>
        <button type="button" aria-pressed={revealed} onClick={() => setRevealed((value) => !value)}>{revealed ? t.hide : t.reveal}</button>
      </div>
      <div className="oy-result" role="status"><strong>{t.rank(best)}</strong><span>{t.measured(budget)}</span></div>
      <div className="oy-last"><span>{t.last}</span><span className="oy-lines" aria-hidden="true">{bits.map((value, i) => <i key={i} data-on={value === 1} />)}</span></div>
      <dl><div><dt>{t.start}</dt><dd>{count("start")}</dd></div><div><dt>{t.explore}</dt><dd>{count("explore")}</dd></div><div><dt>{t.exploit}</dt><dd>{count("exploit")}</dd></div></dl>
    </div>
    <figure>
      <svg viewBox="0 0 640 640" role="img" aria-label={`${t.grid}. ${t.measured(budget)}. ${t.rank(best)}.`}>
        {Array.from({ length: STATES }, (_, i) => { const r = Math.floor(i / 16), c = i % 16, state = (gray(r) << 4) | gray(c), n = order.get(state), x = c * 40, y = r * 40, seen = n !== undefined; return <g key={state}>
          <rect x={x + 1.5} y={y + 1.5} width={37} height={37} rx={3} fill={seen || revealed ? shade(field.cost[state]) : "#fff"} fillOpacity={seen ? 1 : revealed ? 0.45 : 0.55} stroke={n === budget - 1 ? "#1d120f" : seen ? "none" : "#d9c5bc"} strokeWidth={n === budget - 1 ? 4 : 1} />
          {seen && <text x={x + 20} y={y + 25.5} textAnchor="middle" fill={field.cost[state] < 0.55 ? "#fff" : "#3a1610"}>{n + 1}</text>}
          {revealed && state === field.best && <circle cx={x + 20} cy={y + 20} r={25} fill="none" stroke="#1d120f" strokeWidth={4} />}
        </g>; })}
      </svg>
      <figcaption><span className="oy-scale"><span>{t.low}</span><i aria-hidden="true" /><span>{t.high}</span></span>{revealed && <span className="oy-truth"><i aria-hidden="true" />{t.truth}</span>}<small>{t.note}</small></figcaption>
    </figure>
  </section>;
}
