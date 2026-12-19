import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbData } from "@/components/v10/Marks";
import { articles, getArticle } from "@/data/insights";
import { evidenceRecords } from "@/data/strategy/evidence";
import { organizationId } from "@/lib/identity";
import { articleUrl, formatDay } from "@/lib/insights";
import { htmlLang, localePath, locales, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ locale: Locale; slug: string }> };
const copy = {
  en: { by: "OneAI Labs", published: "Published", updated: "Updated", short: "The short answer", sources: "Records behind this article", related: "Related pages", more: "More articles", note: "Drafted with AI assistance from our published records." },
  zh: { by: "OneAI Labs", published: "发布于", updated: "更新于", short: "简短回答", sources: "本文依据的记录", related: "相关页面", more: "更多文章", note: "本文依据我们已发布的记录，由 AI 协助起草。" }
} as const;

export const generateStaticParams = () => articles.flatMap(({ slug }) => locales.map((locale) => ({ locale, slug })));
export async function generateMetadata({ params }: Params) {
  const { locale, slug } = await params, item = getArticle(slug);
  if (!item) return {};
  const base = pageMetadata(locale, `/insights/${slug}`, { en: { title: item.title.en, description: item.description.en }, zh: { title: item.title.zh, description: item.description.zh } });
  return { ...base, openGraph: { ...base.openGraph, type: "article" as const, publishedTime: item.published, modifiedTime: item.updated ?? item.published } };
}

export default async function ArticlePage({ params }: Params) {
  const { locale, slug } = await params, item = getArticle(slug);
  if (!item) notFound();
  const t = copy[locale], url = articleUrl(slug, locale), records = item.sources.map((id) => evidenceRecords.find((record) => record.id === id)!);
  const schema = {
    "@context": "https://schema.org", "@type": "TechArticle", headline: item.title[locale], description: item.description[locale],
    datePublished: item.published, dateModified: item.updated ?? item.published, inLanguage: htmlLang(locale), url, mainEntityOfPage: url,
    author: { "@type": "Organization", "@id": organizationId, name: "OneAI Labs" }, publisher: { "@id": organizationId }
  };
  return <article className={`x-page ins ins-article x-${locale}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <BreadcrumbData locale={locale} trail={[{ name: locale === "zh" ? "文章" : "Articles", path: "/insights" }, { name: item.title[locale], path: `/insights/${slug}` }]} />
    <header className="ins-head"><h1>{item.title[locale]}</h1>
      <p>{t.by}{locale === "zh" ? "，" : ". "}{t.published} <time dateTime={item.published}>{formatDay(item.published, locale)}</time>{item.updated && <>. {t.updated} <time dateTime={item.updated}>{formatDay(item.updated, locale)}</time></>}</p></header>
    <div className="ins-body">
      <section className="ins-short"><h2>{t.short}</h2><p>{item.answer[locale]}</p></section>
      {item.blocks.map((block) => <section key={block.heading.en}><h2>{block.heading[locale]}</h2>
        {block.text[locale].map((text) => <p key={text}>{text}</p>)}
        {block.list && <ul>{block.list[locale].map((text) => <li key={text}>{text}</li>)}</ul>}
        {block.table && <><div className="ins-table" role="region" aria-label={block.heading[locale]} tabIndex={0}><table>
          <thead><tr>{block.table.head[locale].map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
          <tbody>{block.table.rows.map((row) => <tr key={row.en[0]}>{row[locale].map((cell, i) => i ? <td key={i}>{cell}</td> : <th key={i} scope="row">{cell}</th>)}</tr>)}</tbody></table></div>
          <p className="ins-note">{block.table.note[locale]}</p></>}
      </section>)}
      <footer>
        <section><h2>{t.sources}</h2><ul>{records.map((record) => <li key={record.id}><Link href={`${localePath(locale, "/research/evidence")}#${record.id}`}>{record.title[locale]}</Link></li>)}</ul></section>
        <section><h2>{t.related}</h2><ul>{item.related.map((link) => <li key={link.href}><Link href={localePath(locale, link.href)}>{link.label[locale]}</Link></li>)}</ul></section>
        <section><h2>{t.more}</h2><ul>{articles.filter((other) => other.slug !== slug).map((other) => <li key={other.slug}><Link href={localePath(locale, `/insights/${other.slug}`)}>{other.title[locale]}</Link></li>)}</ul></section>
        <p className="ins-note">{t.note}</p>
      </footer>
    </div>
  </article>;
}
