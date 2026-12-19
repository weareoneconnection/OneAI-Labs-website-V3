import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { ArchitectureExplorer } from "@/components/vision/ArchitectureExplorer";
import { VisionEditions, VisionHorizons } from "@/components/vision/VisionEditions";
import { VisionBlock } from "@/components/vision/VisionBlocks";
import { VisionReader } from "@/components/vision/VisionReader";
import { site } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";
import { architectureSystems, CURRENT, editionMeta, editionPath, figureSrc, loadPaper, pdfPath, type EditionId } from "@/lib/vision/load";
import { STATUS, type Chapter, type Part } from "@/lib/vision/parse.mjs";

const copy = {
  en: {
    read: "Read online", pdf: "Download PDF", contents: "Contents", front: "Opening", back: "Appendices",
    part: (n: string) => `Part ${n}`, since: "This text is fixed. Results recorded after it appear only in the", sinceLink: "research evidence center", version: "Version", other: "中文版", otherPdf: "Chinese PDF", history: "Editions and checksums",
    explore: "Explore the architecture", exploreIntro: "Choose a system to see what it is responsible for and what it must never do. The text comes from Table A.1 of this paper.",
    waoc: "Visit We Are One Connection", manifesto: "Closing",
    archived: (v: string) => `You are reading an earlier edition, kept unchanged. Version ${v} replaces it.`, newer: (v: string) => `Read Version ${v}`
  },
  zh: {
    read: "在线阅读", pdf: "下载 PDF", contents: "目录", front: "卷首", back: "附录",
    part: (n: string) => `第${({ I: "一", II: "二", III: "三", IV: "四", V: "五", VI: "六" } as Record<string, string>)[n]}篇`, since: "正文保持不变，此后的新结果只记录在", sinceLink: "研究证据中心", version: "版本", other: "English edition", otherPdf: "英文版 PDF", history: "版本与校验值",
    explore: "探索架构", exploreIntro: "选择一个系统，查看它负责什么，以及它绝不能做什么。文字取自本文表 A.1。",
    waoc: "访问 We Are One Connection", manifesto: "终章",
    archived: (v: string) => `这是原样保留的历史版本，现已由 ${v} 版取代。`, newer: (v: string) => `阅读 ${v} 版`
  }
} as const;

// Part titles are set in capitals in the manuscript.
const partTitle = (title: string) => title.toLowerCase().replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
const chapterNumber = (chapter: Chapter) => chapter.id.startsWith("ch") ? chapter.id.slice(2) : chapter.id.startsWith("app") ? chapter.id.slice(3).toUpperCase() : "";

function Contents({ parts, locale }: { parts: Part[]; locale: Locale }) {
  const t = copy[locale];
  return <>{parts.map((part) => <div key={part.id}>
    <p>{part.numeral ? `${t.part(part.numeral)}${locale === "zh" ? "　" : " · "}${partTitle(part.title ?? "")}` : part.id === "front" ? t.front : t.back}</p>
    <ol>{part.chapters.map((chapter) => <li key={chapter.id}><a href={`#${chapter.id}`}><span>{chapterNumber(chapter)}</span>{chapter.title}</a></li>)}</ol>
  </div>)}</>;
}

function ChapterView({ chapter, locale, edition }: { chapter: Chapter; locale: Locale; edition: EditionId }) {
  return <section className="vp-chapter" id={chapter.id} data-vision-chapter aria-labelledby={`${chapter.id}-title`}>
    <header>{chapter.label && <p>{chapter.label}</p>}<h2 id={`${chapter.id}-title`}>{chapter.title}</h2></header>
    {chapter.blocks.map((block, i) => <VisionBlock key={i} block={block} locale={locale} edition={edition} />)}
  </section>;
}

export function VisionPaper({ locale, edition: id = CURRENT }: { locale: Locale; edition?: EditionId }) {
  const { parts } = loadPaper(locale, id);
  const t = copy[locale];
  const edition = editionMeta(id), latest = editionMeta(CURRENT).version;
  const meta = edition[locale];
  const other: Locale = locale === "zh" ? "en" : "zh";
  const systems = architectureSystems(parts).map((system) => ({ ...system, statusLabels: system.status.map((code) => STATUS[code][locale]) }));
  return <article className={`vp vp-${locale}`}>
    <VisionReader locale={locale} />
    {id !== CURRENT && <p className="vp-archived">{t.archived(latest)} <Link href={localePath(locale, "/vision")}>{t.newer(latest)}</Link></p>}
    <header className="vp-hero">
      <img className="vp-hero-art" src={figureSrc(1, locale, id)} width={900} height={600} alt="" fetchPriority="high" />
      <div className="vp-hero-copy">
        <p className="vp-kind">{meta.kind}</p>
        <h1>{meta.title}</h1>
        <p className="vp-subtitle">{meta.subtitle}</p>
        <p className="vp-line">{meta.line}</p>
        <div className="vp-actions">
          <a className="vp-button" href="#summary">{t.read}<ArrowDown size={16} aria-hidden="true" /></a>
          <a className="vp-button vp-button-quiet" href={pdfPath(locale, id)} download>{t.pdf}<Download size={16} aria-hidden="true" /></a>
        </div>
        <p className="vp-edition">{t.version} {edition.version} · {meta.dateLabel} · <Link href={localePath(other, editionPath(id))} hrefLang={other === "zh" ? "zh-CN" : "en"} lang={other === "zh" ? "zh-CN" : "en"}>{t.other}</Link> · <a href={pdfPath(other, id)} download>{t.otherPdf}</a> · <a href="#editions">{t.history}</a></p>
        {id === CURRENT && <p className="vp-edition vp-since">{t.since} <Link href={localePath(locale, "/research/evidence")}>{t.sinceLink}</Link></p>}
      </div>
    </header>
    <details className="vp-mobile-contents"><summary>{t.contents}</summary><nav aria-label={t.contents}><Contents parts={parts} locale={locale} /></nav></details>
    <div className="vp-layout">
      <nav className="vp-contents" data-vision-nav aria-label={t.contents}><Contents parts={parts} locale={locale} /></nav>
      <div className="vp-body" id="vision-paper">
        {parts.map((part) => <div key={part.id}>
          {part.id !== "front" && <div className="vp-part" id={part.id}>
            <img src={figureSrc(1, locale, id)} width={900} height={600} alt="" loading="lazy" />
            {part.numeral && <p>{t.part(part.numeral)}</p>}
            <div className="vp-part-title" role="heading" aria-level={2}>{part.title ? partTitle(part.title) : t.back}</div>
            {part.epigraph && <p className="vp-epigraph">{part.epigraph}</p>}
          </div>}
          {part.chapters.map((chapter) => <ChapterView key={chapter.id} chapter={chapter} locale={locale} edition={id} />)}
          {part.id === "front" && <section className="vp-chapter vp-explore" id="architecture" aria-labelledby="architecture-title">
            <header><h2 id="architecture-title">{t.explore}</h2></header>
            <p>{t.exploreIntro}</p>
            <ArchitectureExplorer systems={systems} locale={locale} />
          </section>}
        </div>)}
      </div>
    </div>
    {id === CURRENT && <VisionHorizons locale={locale} />}
    <VisionEditions locale={locale} />
    <section className="vp-manifesto" id="manifesto" aria-label={t.manifesto}>
      <h2>ONE ORIGIN.<br />INFINITE INTELLIGENCE.</h2>
      {meta.manifesto.map((text) => <p key={text}>{text}</p>)}
      <p className="vp-omega">ONEAI LABS Ω</p>
      <p className="vp-end">WE ARE ONE CONNECTION.</p>
      <div className="vp-actions">
        <a className="vp-button" href={pdfPath(locale, id)} download>{t.pdf}<Download size={16} aria-hidden="true" /></a>
        <a className="vp-button vp-button-quiet" href={site.waocUrl} target="_blank" rel="noopener noreferrer">{t.waoc}<ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </section>
  </article>;
}
