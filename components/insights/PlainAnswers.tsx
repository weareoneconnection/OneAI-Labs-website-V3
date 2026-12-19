import { answers, type AnswerId } from "@/data/answers";
import { getSystem } from "@/data/strategy/registry";
import type { Locale } from "@/lib/i18n";

/** Says what the system is before the page explains it. */
export function PlainAnswers({ id, locale }: { id: AnswerId; locale: Locale }) {
  const item = answers[id], name = getSystem(id).name[locale];
  const rows = locale === "zh"
    ? [[`${name} 是什么？`, item.what.zh], ["适合谁？", item.who.zh], ["现在能做什么？", item.now.zh]]
    : [[`What is ${name}?`, item.what.en], ["Who is it for?", item.who.en], ["What works today?", item.now.en]];
  return <section className="ins-answers" lang={locale === "zh" ? "zh-CN" : "en"}>{rows.map(([question, text]) => <div key={question}><h2>{question}</h2><p>{text}</p></div>)}</section>;
}
