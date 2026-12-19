import { createHash } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { Download } from "lucide-react";
import { MaturityMark } from "@/components/v10/Marks";
import { current, previous, type Edition } from "@/data/strategy/publications";
import { horizons } from "@/data/strategy/registry";
import { site } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";

const copy = {
  en: { horizons: "Entering a new horizon", horizonsIntro: "None of these has a date. Work begins when the condition is met, and stops if the evidence fails.", entry: "What must come first", evidence: "What would count as proof", today: "Today", embodied: "Read about embodied intelligence",
    editions: "Editions", current: "Current edition", earlier: "Earlier editions", online: "Read online", date: "Published", history: "What changed", cite: "How to cite", noDoi: "No DOI has been assigned, and the paper has not been reviewed by an outside body.", files: "Files", check: "To check a download, compare its SHA-256 value with the one shown here.", lang: { en: "English PDF", zh: "Chinese PDF" } },
  zh: { horizons: "进入新的视野", horizonsIntro: "以下各项都没有时间表。条件满足时才开始，证据不成立就停止。", entry: "必须先具备什么", evidence: "什么才算证明", today: "目前", embodied: "了解具身智能",
    editions: "版本", current: "当前版本", earlier: "历史版本", online: "在线阅读", date: "发布日期", history: "更新内容", cite: "引用方式", noDoi: "尚未分配 DOI，也未经过外部机构评审。", files: "文件", check: "下载后，可将文件的 SHA-256 值与此处比对。", lang: { en: "英文版 PDF", zh: "中文版 PDF" } }
} as const;

export function VisionHorizons({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <section className="vp-horizons" id="horizons" aria-labelledby="vp-horizons-title">
    <div className="vp-after-head"><h2 id="vp-horizons-title">{t.horizons}</h2><p>{t.horizonsIntro}</p></div>
    <ol>{horizons.map((item) => <li key={item.id}>
      <div><h3>{item.name}</h3><p>{item.aim[locale]}</p><MaturityMark value={item.maturity} locale={locale} /></div>
      <dl><div><dt>{t.today}</dt><dd>{item.today[locale]}</dd></div><div><dt>{t.entry}</dt><dd>{item.entry[locale]}</dd></div><div><dt>{t.evidence}</dt><dd>{item.evidence[locale]}</dd></div></dl>
    </li>)}</ol>
    <p><Link href={localePath(locale, "/research/embodied-intelligence")}>{t.embodied}</Link></p>
  </section>;
}

/** Read at build from the file that is served, so the checksum cannot drift from the download. */
function file(name: string) {
  const path = join(process.cwd(), "public", "whitepapers", name);
  return { href: `/whitepapers/${name}`, size: `${(statSync(path).size / 1048576).toFixed(1)} MB`, sha: createHash("sha256").update(readFileSync(path)).digest("hex") };
}

function EditionView({ edition, locale, label }: { edition: Edition; locale: Locale; label?: string }) {
  const t = copy[locale], year = edition.date.slice(0, 4);
  return <div className="vp-edition-card">
    <div>{label && <p>{label}</p>}<h3>{locale === "zh" ? `${edition.version} 版` : `Version ${edition.version}`}</h3><Link className="vp-edition-read" href={localePath(locale, edition.path)}>{t.online}</Link></div>
    <dl>
      <div><dt>{t.date}</dt><dd><time dateTime={edition.date}>{edition.dateLabel[locale]}</time></dd></div>
      <div><dt>{t.history}</dt><dd>{edition.changes[locale]}</dd></div>
      <div><dt>{t.files}</dt><dd>{(["en", "zh"] as const).map((lang) => { const pdf = file(edition.files[lang]); return <div className="vp-file" key={lang}><a href={pdf.href} download>{t.lang[lang]}<Download size={15} aria-hidden="true" /></a><span>{pdf.size}</span><code>{pdf.sha}</code></div>; })}<p>{t.check}</p></dd></div>
      <div><dt>{t.cite}</dt><dd><cite>{locale === "zh" ? `${site.legalName}（${year}）。《${edition.title.zh}》，${edition.version} 版。${site.url}/zh${edition.path}` : `${site.legalName} (${year}). ${edition.title.en} (Version ${edition.version}). ${site.url}${edition.path}`}</cite><p>{t.noDoi}</p></dd></div>
    </dl>
  </div>;
}

export function VisionEditions({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <section className="vp-editions" id="editions" aria-labelledby="vp-editions-title">
    <h2 id="vp-editions-title">{t.editions}</h2>
    <EditionView edition={current} locale={locale} label={t.current} />
    <div className="vp-earlier"><h3>{t.earlier}</h3>{previous.map((edition) => <EditionView key={edition.version} edition={edition} locale={locale} />)}</div>
  </section>;
}
