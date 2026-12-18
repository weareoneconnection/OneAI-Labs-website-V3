import { ConnectionMark, MaturityMark } from "@/components/v10/Marks";
import { genesis, getSystem, manufacturingTerms, stages, targetLoop, type Genesis } from "@/data/strategy/registry";
import type { Locale } from "@/lib/i18n";

const copy = {
  en: { title: "Three ways to make something new", intro: "Genesis is our word for making a capability that was not there before. Each direction asks one question and is judged on evidence.", now: "Today", next: "Next proof", loop: "The loop we are working towards", loopIntro: "Read it as a design. The line before each step shows whether that step is connected today.", rule: "Verification sets the pace", ruleText: "Candidates can be generated faster than they can be checked. We therefore treat checking as the limit on safe improvement, a conjecture we call verification-bounded evolution.", test: "The generation test", testText: "A system passes when it makes a version of itself that does better on tasks frozen beforehand, at equal total cost, and an outside party repeats the result. No system here has passed.", terms: "Six ways to make a capability", termsIntro: "These are often confused. Doing one of them does not mean that any other has been done.", what: "What it does", today: "At OneAI Labs today", status: "Status", method: "Method" },
  zh: { title: "创造新事物的三个方向", intro: "我们用“创生”表示做出原先不存在的能力。每个方向只问一个问题，并由证据评判。", now: "目前", next: "下一项证明", loop: "我们努力接通的循环", loopIntro: "请把它看作设计图。每一步之前的线条，表示这一步目前是否接通。", rule: "验证决定速度", ruleText: "生成候选的速度，可以快过检查候选的速度。因此，我们把检查视为安全改进的上限，并把这个猜想称为“验证有界进化”。", test: "创生检验", testText: "如果一个系统造出的新版本，在事先冻结的任务上以相同总成本取得更好的成绩，并由外部复现，它才算通过。目前没有任何系统通过。", terms: "制造能力的六种方法", termsIntro: "这些方法经常被混为一谈。做到其中一种，不等于做到了其他任何一种。", what: "它做什么", today: "OneAI Labs 目前的情况", status: "状态", method: "方法" }
} as const;

export function GenesisDirections({ locale, focus }: { locale: Locale; focus?: Genesis["id"] }) {
  const t = copy[locale];
  return <section className="x-genesis" aria-labelledby="x-genesis-title">
    <div className="x-head"><h2 id="x-genesis-title">{t.title}</h2><p>{t.intro}</p></div>
    <ol>{genesis.map((item) => <li key={item.id} data-focus={focus === item.id || undefined}>
      <h3>{item.name[locale]}</h3><p className="x-question">{item.question[locale]}</p>
      <dl><div><dt>{t.now}</dt><dd>{item.now[locale]}</dd></div><div><dt>{t.next}</dt><dd>{item.next[locale]}</dd></div></dl>
      <p className="x-genesis-foot"><MaturityMark value={item.maturity} locale={locale} /><span>{item.systems.map((id) => getSystem(id).name[locale]).join(locale === "zh" ? "、" : ", ")}</span></p>
    </li>)}</ol>
  </section>;
}

export function TargetLoop({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <section className="x-loop" id="target" aria-labelledby="x-loop-title">
    <div className="x-head"><div><p className="x-stage">{stages.target.label[locale]}</p><h2 id="x-loop-title">{t.loop}</h2></div><p>{t.loopIntro}</p></div>
    <ol>{targetLoop.map((step) => <li key={step.id} data-into={step.into}>
      {step.into && <ConnectionMark value={step.into} locale={locale} />}
      <strong>{step.name[locale]}</strong><span>{step.does[locale]}</span>
    </li>)}</ol>
    <div className="x-rules"><div><h3>{t.rule}</h3><p>{t.ruleText}</p></div><div><h3>{t.test}</h3><p>{t.testText}</p></div></div>
  </section>;
}

export function ManufacturingTerms({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <section className="x-terms" aria-labelledby="x-terms-title">
    <div className="x-head"><h2 id="x-terms-title">{t.terms}</h2><p>{t.termsIntro}</p></div>
    <div className="x-table" role="region" aria-label={t.terms} tabIndex={0}><table>
      <thead><tr>{[t.method, t.what, t.today, t.status].map((head) => <th scope="col" key={head}>{head}</th>)}</tr></thead>
      <tbody>{manufacturingTerms.map((term) => <tr key={term.name.en}><th scope="row">{term.name[locale]}</th><td>{term.what[locale]}</td><td>{term.today[locale]}</td><td><MaturityMark value={term.maturity} locale={locale} /></td></tr>)}</tbody>
    </table></div>
  </section>;
}
