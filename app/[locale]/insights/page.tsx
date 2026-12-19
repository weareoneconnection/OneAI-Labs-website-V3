import Link from "next/link";
import { BreadcrumbData } from "@/components/v10/Marks";
import { articles } from "@/data/insights";
import { formatDay } from "@/lib/insights";
import { localePath } from "@/lib/i18n";
import { pageMetadata, type PageParams } from "@/lib/seo";

const meta = {
  en: { title: "AI Engineering Articles: Inference, Agents and Evidence", description: "Articles from OneAI Labs on local LLM inference, AI agents and release decisions. Each one names its measurements, its limits and the record behind it." },
  zh: { title: "AI 工程文章：推理、智能体与证据", description: "OneAI Labs 关于本地大模型推理、AI 智能体与发布决策的文章。每篇都写明测量结果、限制，以及背后的记录。" }
};
const copy = {
  en: { title: "What we measured, and what we decided", intro: "Articles from our own work, including the results we turned down.", feed: "Follow by RSS" },
  zh: { title: "我们测到了什么，又作了什么决定", intro: "这些文章来自我们自己的工作，也包括被我们拒绝的结果。", feed: "通过 RSS 订阅" }
} as const;

export async function generateMetadata({ params }: PageParams) { const { locale } = await params; return pageMetadata(locale, "/insights", meta); }
export default async function InsightsPage({ params }: PageParams) {
  const { locale } = await params, t = copy[locale];
  return <div className={`x-page ins x-${locale}`}>
    <BreadcrumbData locale={locale} trail={[{ name: locale === "zh" ? "文章" : "Articles", path: "/insights" }]} />
    <header className="ins-head"><h1>{t.title}</h1><p>{t.intro} <a href={localePath(locale, "/feed.xml")}>{t.feed}</a></p></header>
    <ol className="ins-list">{articles.map((item) => <li key={item.slug}>
      <time dateTime={item.published}>{formatDay(item.published, locale)}</time>
      <div><h2><Link href={localePath(locale, `/insights/${item.slug}`)}>{item.title[locale]}</Link></h2><p>{item.description[locale]}</p></div>
    </li>)}</ol>
  </div>;
}
