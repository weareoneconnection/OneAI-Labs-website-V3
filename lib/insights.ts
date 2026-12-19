import { articles } from "@/data/insights";
import { site } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";

export const formatDay = (day: string, locale: Locale) => new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));
export const articleUrl = (slug: string, locale: Locale) => `${site.url}${localePath(locale, `/insights/${slug}`)}`;
const escape = (text: string) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export function feed(locale: Locale) {
  const zh = locale === "zh", self = `${site.url}${localePath(locale, "/feed.xml")}`;
  const items = articles.map((item) => `<item><title>${escape(item.title[locale])}</title><link>${articleUrl(item.slug, locale)}</link><guid>${articleUrl(item.slug, locale)}</guid><pubDate>${new Date(`${item.published}T00:00:00Z`).toUTCString()}</pubDate><description>${escape(item.description[locale])}</description></item>`).join("");
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${zh ? "OneAI Labs 文章" : "OneAI Labs articles"}</title><link>${site.url}${localePath(locale, "/insights")}</link><description>${zh ? "关于推理、智能体与证据的工程文章。" : "Engineering articles on inference, agents and evidence."}</description><language>${zh ? "zh-cn" : "en"}</language><atom:link href="${self}" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
  return new Response(body, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
