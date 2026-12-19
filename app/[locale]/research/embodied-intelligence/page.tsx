import { SystemRecord } from "@/components/omega/SystemRecord";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BreadcrumbData, MaturityMark } from "@/components/v10/Marks";
import { computerQuestions, humanStack, physicalRoute } from "@/data/strategy/omega";
import { loop, manufacturing, physical, safeguards, virtual } from "@/data/strategy/embodiment";
import { localePath } from "@/lib/i18n";
import { pageMetadata, type PageParams } from "@/lib/seo";

const meta = {
  en: { title: "Embodied Intelligence", description: "From a digital human that can talk today, to robots and factories that do not exist yet: what OneAI Labs has built, what it studies, and the safety rules that come first." },
  zh: { title: "具身智能", description: "从今天能够对话的数字人，到尚不存在的机器人与工厂：OneAI Labs 已经做出什么、正在研究什么，以及必须先行的安全规则。" }
};
export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/research/embodied-intelligence", meta);
}

const copy = {
  en: {
    research: "Research", title: ["From digital presence", "to physical intelligence."],
    intro: "Intelligence learns differently once it has a body, because the world answers back. We are starting with a body made of light and sound. Arms, hands and factories come much later, if they can be made safe.",
    note: "Only the first of these three layers has been built.",
    one: { tag: "Virtual embodiment", name: "OneAI Digital Human", body: "A character you can speak with. It listens, thinks, remembers what you allow and answers with a voice and a moving face.", built: "What it can do", stack: "How it reaches a screen" },
    route: { title: "The route, and where we stand on it", body: "Order shows what depends on what. It is not a timetable.", computer: "Open questions for an AI-native computer" },
    measured: { title: "One test, seven turns", text: "Measured on one Mac on 6 November 2026. This is a demonstration, not a performance claim.", items: [["2.9 s", "typical wait before it speaks"], ["4.0 s", "wait at the 95th percentile"], ["7–9 ms", "to fall silent when interrupted"]] },
    bridge: "An animated character, a virtual agent or a simulation is not robot control. Crossing from the first layer to the second needs new science, new hardware and a separate safety system.",
    two: { tag: "Physical embodiment", name: "OneRobot", body: "A future research direction. There is no OneRobot machine, controller or simulator. The drawing shows how authority would have to be arranged.", request: "Requests a movement", mind: "Intelligence", limit: "Safety system", limitText: "Own sensors, own hardware, fixed limits", body2: "Robot body", stop: "Person and emergency stop", stopText: "Takes control or cuts power directly", lineAllow: "Allowed movement only" },
    three: { tag: "Physical manufacturing", name: "OneFactory", body: "A long-term intention: production in which each part carries its own record from design to inspection. There is no factory or production line." },
    loop: { title: "The loop that would connect them", body: "Every real action is compared with a prediction made beforehand. The difference is what the system learns from." },
    safety: { title: "Conditions for touching the world", body: "These apply before any machine moves. They are not features to be added later." },
    next: { title: "Follow the work", contact: "Discuss this research", evidence: "See the measurements", vision: "When we would begin" }
  },
  zh: {
    research: "研究", title: ["从数字存在，", "走向物理智能。"],
    intro: "智能一旦拥有身体，学习方式就会不同，因为世界会给出回应。我们先从由光与声音构成的身体开始。手臂、双手与工厂要晚得多，而且前提是能够做到安全。",
    note: "这三层之中，目前只建成了第一层。",
    one: { tag: "虚拟具身", name: "OneAI 数字人", body: "一个可以与之交谈的角色。它会倾听、思考，记住你允许它记住的事，并用声音与活动的面容作答。", built: "它能做什么", stack: "它如何呈现在屏幕上" },
    route: { title: "这条路线，以及我们所在的位置", body: "顺序表示先后依赖，不代表时间表。", computer: "AI 原生计算机有待回答的问题" },
    measured: { title: "一次测试，七轮对话", text: "2026 年 11 月 6 日在一台 Mac 上测得。这是一次演示，不是性能承诺。", items: [["2.9 秒", "开口前的典型等待"], ["4.0 秒", "95 分位的等待"], ["7–9 毫秒", "被打断后停下所需时间"]] },
    bridge: "动画角色、虚拟智能体或仿真，都不等于机器人控制。从第一层跨到第二层，需要新的科学、新的硬件，以及独立的安全系统。",
    two: { tag: "物理具身", name: "OneRobot", body: "这是未来的研究方向，目前没有 OneRobot 机器、控制器或仿真器。图中展示的是权限必须如何安排。", request: "请求一个动作", mind: "智能", limit: "安全系统", limitText: "独立传感器、独立硬件、固定限制", body2: "机器人身体", stop: "人与急停", stopText: "直接接管或切断动力", lineAllow: "只放行获准的动作" },
    three: { tag: "物理制造", name: "OneFactory", body: "这是长期意图：让每个部件从设计到检验都带有自己的记录。目前没有工厂，也没有生产线。" },
    loop: { title: "把三层连在一起的循环", body: "每一个真实动作，都要与事先写下的预测作比较。系统从两者的差别中学习。" },
    safety: { title: "触碰世界的条件", body: "在任何机器动起来之前，这些条件就已生效。它们不是日后再补的功能。" },
    next: { title: "继续了解", contact: "交流这项研究", evidence: "查看测量记录", vision: "我们何时才会开始" }
  }
} as const;

/** One head in profile, drawn as depth contours: the body that exists is only an image. */
const PROFILE = "M196 18C232 24 252 48 254 78C255 92 252 98 257 108L273 132C276 137 271 141 263 142C262 148 267 151 265 156C263 159 259 160 258 162C262 165 262 169 259 173C255 178 258 183 255 190C250 201 232 203 218 201C212 212 214 226 226 238C250 250 276 258 292 284";

export default async function EmbodiedPage({ params }: PageParams) {
  const { locale } = await params; const t = copy[locale];
  return <article className={`x-page em x-${locale}`}>
    <BreadcrumbData locale={locale} trail={[{ name: t.research, path: "/research" }, { name: meta[locale].title, path: "/research/embodied-intelligence" }]} />
    <header className="em-hero">
      <div><h1>{t.title.map((line) => <span key={line}>{line} </span>)}</h1><p>{t.intro}</p><p className="em-note">{t.note}</p></div>
      <svg viewBox="0 0 360 300" aria-hidden="true" focusable="false">{Array.from({ length: 20 }, (_, i) => <path key={i} d={PROFILE} transform={`translate(${52 - i * 12.5} ${i * 1.5}) scale(1 ${1 - i * 0.006})`} style={{ opacity: i === 0 ? 1 : 0.72 - i * 0.033 }} strokeWidth={i === 0 ? 3.2 : 1.1} />)}</svg>
    </header>

    <section className="em-layer em-one" id="virtual" aria-labelledby="em-virtual">
      <div className="em-title"><p>{t.one.tag}</p><h2 id="em-virtual">{t.one.name}</h2><p className="em-lead">{t.one.body}</p></div>
      <div className="em-one-body">
        <ul aria-label={t.one.built}>{virtual.map((item) => <li key={item.name.en}><h3>{item.name[locale]}</h3><p>{item.text[locale]}</p><MaturityMark value={item.maturity} locale={locale} /></li>)}</ul>
        <aside><h3>{t.measured.title}</h3><dl>{t.measured.items.map(([value, label]) => <div key={value}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><p>{t.measured.text}</p></aside>
      </div>
    </section>

    <section className="em-stack" aria-labelledby="em-stack"><h3 id="em-stack">{t.one.stack}</h3>
      <dl>{humanStack.map((item) => <div key={item.name.en}><dt>{item.name[locale]}</dt><dd>{item.text[locale]}</dd><dd><MaturityMark value={item.maturity} locale={locale} /></dd></div>)}</dl></section>

    <p className="em-bridge">{t.bridge}</p>

    <section className="em-layer em-two" id="physical" aria-labelledby="em-physical">
      <div className="em-title"><p>{t.two.tag}</p><h2 id="em-physical">{t.two.name}</h2><p className="em-lead">{t.two.body}</p><MaturityMark value="long" locale={locale} /></div>
      <div className="em-control">
        <div className="em-mind"><strong>{t.two.mind}</strong><ol>{physical.map((item) => <li key={item.name.en}><b>{item.name[locale]}</b><span>{item.text[locale]}</span></li>)}</ol></div>
        <p className="em-wire">{t.two.request}</p>
        <div className="em-guard"><strong>{t.two.limit}</strong><span>{t.two.limitText}</span></div>
        <p className="em-wire">{t.two.lineAllow}</p>
        <div className="em-body"><strong>{t.two.body2}</strong></div>
        <div className="em-stop"><strong>{t.two.stop}</strong><span>{t.two.stopText}</span></div>
      </div>
    </section>

    <section className="em-layer em-three" id="manufacturing" aria-labelledby="em-manufacturing">
      <div className="em-title"><p>{t.three.tag}</p><h2 id="em-manufacturing">{t.three.name}</h2><p className="em-lead">{t.three.body}</p><MaturityMark value="long" locale={locale} /></div>
      <ol>{manufacturing.map((item) => <li key={item.name.en}><h3>{item.name[locale]}</h3><p>{item.text[locale]}</p></li>)}</ol>
    </section>

    <section className="em-route" id="route" aria-labelledby="em-route">
      <div className="x-head"><h2 id="em-route">{t.route.title}</h2><p>{t.route.body}</p></div>
      <ol>{physicalRoute.map((item) => <li key={item.name.en}><h3>{item.name[locale]}</h3><p>{item.text[locale]}</p><MaturityMark value={item.maturity} locale={locale} /></li>)}</ol>
      <div className="em-computer"><h3>{t.route.computer}</h3><dl>{computerQuestions.map((item) => <div key={item.name.en}><dt>{item.name[locale]}</dt><dd>{item.text[locale]}</dd></div>)}</dl></div>
    </section>

    <section className="em-loop" aria-labelledby="em-loop">
      <div className="x-head"><h2 id="em-loop">{t.loop.title}</h2><p>{t.loop.body}</p></div>
      <ol>{loop.map((item) => <li key={item.name.en} data-maturity={item.maturity}><h3>{item.name[locale]}</h3><p>{item.text[locale]}</p><MaturityMark value={item.maturity} locale={locale} /></li>)}</ol>
    </section>

    <SystemRecord id="digital-human" locale={locale} />

    <section className="em-safety" aria-labelledby="em-safety">
      <div className="x-head"><h2 id="em-safety">{t.safety.title}</h2><p>{t.safety.body}</p></div>
      <dl>{safeguards.map((item) => <div key={item.name.en}><dt>{item.name[locale]}</dt><dd>{item.text[locale]}</dd></div>)}</dl>
      <nav aria-label={t.next.title}>
        <Link className="x-button" href={`${localePath(locale, "/contact")}?intent=research`}>{t.next.contact}<ArrowUpRight size={17} aria-hidden="true" /></Link>
        <Link className="x-link" href={`${localePath(locale, "/research/evidence")}#OAL-HUMAN-01`}>{t.next.evidence}</Link>
        <Link className="x-link" href={`${localePath(locale, "/vision")}#horizons`}>{t.next.vision}</Link>
      </nav>
    </section>
  </article>;
}
