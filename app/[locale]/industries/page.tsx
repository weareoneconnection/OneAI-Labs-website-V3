import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BreadcrumbData, MaturityMark } from "@/components/v10/Marks";
import { entryTest, futureIndustries, getSystem, industries } from "@/data/strategy/registry";
import { localePath } from "@/lib/i18n";
import { pageMetadata, type PageParams } from "@/lib/seo";

const meta = {
  en: { title: "Industries — One Core. Infinite Industries.", description: "Film, construction and market research are the first three industries of OneAI Labs. See what each product does, where its limits are, and how a new field is chosen." },
  zh: { title: "产业 — 一个智能核心，无限产业", description: "影视、建筑与市场研究是 OneAI Labs 的前三个产业。了解每个产品能做什么、限制在哪里，以及如何选择新的领域。" }
};
export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/industries", meta);
}
const copy = {
  en: { title: ["One Core.", "Infinite Industries."], intro: "Every industry asks the same things of intelligence: understand the work, act within limits and show what was done. We build that once, and let each field shape the rest.", shared: "The core is shared by design. These three products are still separate today, and none has a verified connection to the platform.", page: "About", open: "Open", external: "opens another site", limit: "Limit",
    future: "Where it could go", futureIntro: "These fields show how far the architecture could reach. We have no product, customer or partner in any of them.", test: "Five questions before a new field", testIntro: "A field with one “no” waits.", cta: "Start a pilot assessment", contact: "Bring us a field", platform: "See the architecture" },
  zh: { title: ["一个智能核心，", "无限产业。"], intro: "每个产业对智能的要求都是相同的：理解工作，在限制之内行动，并说明做过什么。这些我们只建造一次，其余由各个领域来塑造。", shared: "共享核心是设计目标。目前这三个产品仍彼此独立，与平台之间都还没有经过验证的连接。", page: "了解", open: "打开", external: "打开其他网站", limit: "限制",
    future: "还能走向哪里", futureIntro: "这些领域说明架构可能延伸到多远。我们在其中没有产品、客户或合作伙伴。", test: "进入新领域前的五个问题", testIntro: "只要有一个答案是“否”，就继续等待。", cta: "发起试点评估", contact: "向我们提出一个领域", platform: "查看技术架构" }
} as const;

export default async function IndustriesPage({ params }: PageParams) {
  const { locale } = await params; const t = copy[locale];
  return <article className={`x-page in x-${locale}`}>
    <BreadcrumbData locale={locale} trail={[{ name: locale === "zh" ? "产业" : "Industries", path: "/industries" }]} />
    <header className="in-hero"><h1>{t.title.map((line) => <span key={line}>{line} </span>)}</h1><p>{t.intro}</p></header>
    <section className="in-list" aria-label={t.title.join(" ")}>
      {industries.map((item) => { const system = getSystem(item.id), name = system.name[locale]; return <article key={item.id} data-industry={item.id}>
        <header><p>{item.sector[locale]}</p><h2>{name}</h2></header>
        <div><p className="in-what">{item.what[locale]}</p>
          <ul>{item.parts.map((part) => <li key={part.name.en}><span>{part.name[locale]}</span><MaturityMark value={part.maturity} locale={locale} /></li>)}</ul>
          <p className="in-limit"><strong>{t.limit}</strong>{item.boundary[locale]}</p>
          <nav aria-label={name}><Link className="x-link" href={localePath(locale, system.href!)}>{t.page} {name}</Link><a className="x-link" href={item.external} target="_blank" rel="noopener noreferrer">{t.open} {name}<ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> ({t.external})</span></a></nav>
        </div></article>; })}
      <p className="in-shared">{t.shared}</p>
    </section>
    <section className="in-future" aria-labelledby="in-future"><div className="x-head"><h2 id="in-future">{t.future}</h2><p>{t.futureIntro}</p></div><ul>{futureIndustries.map((item) => <li key={item.en}>{item[locale]}</li>)}</ul></section>
    <section className="in-test" aria-labelledby="in-test"><div><h2 id="in-test">{t.test}</h2><p>{t.testIntro}</p></div><div><ol>{entryTest.map((item) => <li key={item.en}>{item[locale]}</li>)}</ol>
      <nav aria-label={t.test}><Link className="x-button" href={localePath(locale, "/pilot")}>{t.cta}</Link><Link className="x-link" href={`${localePath(locale, "/contact")}?intent=partner`}>{t.contact}</Link><Link className="x-link" href={localePath(locale, "/platform")}>{t.platform}</Link></nav></div></section>
  </article>;
}
