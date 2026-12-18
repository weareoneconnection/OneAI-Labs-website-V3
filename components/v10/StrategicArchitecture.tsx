import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MaturityMark } from "@/components/v10/Marks";
import { dimensions, getSystem, layers, maturity, maturityIds, stageIds, stages, type Layer } from "@/data/strategy/registry";
import { localePath, type Locale } from "@/lib/i18n";

const copy = {
  en: { title: "The whole intention, in section", intro: "A cut through everything OneAI Labs is building or hopes to build, from the widest purpose to ideas that have no prototype. Position shows purpose. It does not show that two systems are connected.", key: "How far each part has come", dims: "Three directions of growth", dimsIntro: "Each direction tests the others. Moving along only one would make us a component supplier, a consultancy or a hardware laboratory.", stages: "Four meanings of architecture", stagesIntro: "This site uses one word for four different things. Each page says which one it is describing.", here: "Today", external: "opens another site" },
  zh: { title: "一张剖面，看清全部意图", intro: "这是一张贯穿 OneAI Labs 全部工作的剖面图，从最宏大的目的，到尚无原型的构想。位置表示用途，不表示两个系统已经连接。", key: "每个部分走到了哪一步", dims: "三个生长方向", dimsIntro: "每个方向都会检验另外两个。只沿一个方向前进，我们会变成部件供应商、咨询公司或硬件实验室。", stages: "“架构”的四种含义", stagesIntro: "本站用同一个词表示四种不同的事物，每个页面都会写明自己描述的是哪一种。", here: "目前", external: "打开其他网站" }
} as const;

function SystemCell({ id, locale }: { id: string; locale: Locale }) {
  const system = getSystem(id), external = system.href?.startsWith("http");
  const body = <><strong>{system.name[locale]}</strong><span>{system.role[locale]}</span><MaturityMark value={system.maturity} locale={locale} /></>;
  if (!system.href) return <div className="x-cell">{body}</div>;
  return external
    ? <a className="x-cell" href={system.href} target="_blank" rel="noopener noreferrer">{body}<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only">{copy[locale].external}</span></a>
    : <Link className="x-cell" href={localePath(locale, system.href)}>{body}<ArrowUpRight size={16} aria-hidden="true" /></Link>;
}

const Stratum = ({ layer, locale }: { layer: Layer; locale: Locale }) =>
  <section className={`x-stratum x-stratum-${layer.id}`} aria-labelledby={`x-layer-${layer.id}`}>
    <header><h3 id={`x-layer-${layer.id}`}>{layer.name[locale]}</h3><p>{layer.note[locale]}</p></header>
    <div className="x-cells">{layer.systems.map((id) => <SystemCell key={id} id={id} locale={locale} />)}</div>
  </section>;

export function StrategicArchitecture({ locale }: { locale: Locale }) {
  const t = copy[locale], trust = layers.find((layer) => layer.id === "trust")!;
  return <section className="x-strategic" id="strategic" aria-labelledby="x-strategic-title">
    <div className="x-head"><div><p className="x-stage">{stages.target.label[locale]}{locale === "zh" ? "与" : " and "}{locale === "zh" ? stages.vision.label.zh : stages.vision.label.en.toLowerCase()}</p><h2 id="x-strategic-title">{t.title}</h2></div><p>{t.intro}</p></div>
    <div className="x-section">
      <div className="x-strata">{layers.filter((layer) => layer.id !== "trust").map((layer) => <Stratum key={layer.id} layer={layer} locale={locale} />)}</div>
      <Stratum layer={trust} locale={locale} />
    </div>
    <div className="x-scale"><h3>{t.key}</h3><dl>{maturityIds.map((id) => <div key={id}><dt><MaturityMark value={id} locale={locale} /></dt><dd>{maturity[id].meaning[locale]}</dd></div>)}</dl></div>
  </section>;
}

/** Axes drawn at true scale to one another: ticks are steps, not dates. */
export function GrowthDimensions({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const axis = { depth: { x: 0, y: 78, r: [1, 0] }, breadth: { x: 128, y: -30, r: [0, 1] }, physical: { x: -122, y: -34, r: [0, 1] } } as const;
  const reached = { depth: 3, breadth: 2, physical: 1 } as const;
  return <section className="x-dimensions" aria-labelledby="x-dimensions-title">
    <div className="x-head"><h2 id="x-dimensions-title">{t.dims}</h2><p>{t.dimsIntro}</p></div>
    <div className="x-dim-layout">
      <svg className="x-dim-art" viewBox="-520 -230 1080 640" aria-hidden="true" focusable="false">
        <path className="x-dim-plane" d="M0 0L512 -120L24 -256L-488 -136Z" /><path className="x-dim-plane" d="M0 0V390L512 270V-120Z" />
        {dimensions.map((dimension) => { const a = axis[dimension.id], last = dimension.path.length - 1, steps = dimension.path.length; return <g key={dimension.id} data-axis={dimension.id}>
          <line x1="0" y1="0" x2={a.x * steps} y2={a.y * steps} className="x-dim-future" />
          <line x1="0" y1="0" x2={a.x * (reached[dimension.id] + 1)} y2={a.y * (reached[dimension.id] + 1)} className="x-dim-reached" />
          {dimension.path.map((step, i) => { const x = a.x * (i + 1), y = a.y * (i + 1), left = dimension.id === "physical"; return <g key={step.en}>
            <circle cx={x} cy={y} r={i <= reached[dimension.id] ? 7 : 6} className={i <= reached[dimension.id] ? "x-dim-on" : "x-dim-off"} />
            <text x={x + (dimension.id === "depth" ? 22 : left ? -4 : 4)} y={y + (dimension.id === "depth" ? 6 : 34)} textAnchor={dimension.id === "depth" ? "start" : "middle"} data-last={i === last}>{step[locale]}</text>
          </g>; })}
        </g>; })}
        <circle r="13" className="x-dim-origin" />
      </svg>
      <ol className="x-dim-text">{dimensions.map((dimension) => <li key={dimension.id} data-axis={dimension.id}>
        <h3>{dimension.name[locale]}</h3><p>{dimension.text[locale]}</p>
        <p className="x-dim-today"><strong>{t.here}</strong>{dimension.path[reached[dimension.id]][locale]}</p>
      </li>)}</ol>
    </div>
  </section>;
}

export function ArchitectureStages({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <section className="x-stages" aria-labelledby="x-stages-title">
    <div className="x-head"><h2 id="x-stages-title">{t.stages}</h2><p>{t.stagesIntro}</p></div>
    <dl>{stageIds.map((id) => <div key={id} data-stage={id}><dt>{stages[id].label[locale]}</dt><dd>{stages[id].text[locale]}</dd></div>)}</dl>
  </section>;
}
