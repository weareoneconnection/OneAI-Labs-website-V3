import Link from "next/link";
import { EvidenceCenter } from "@/components/v10/EvidenceCenter";
import { BreadcrumbData } from "@/components/v10/Marks";
import { evidenceRecords, hypotheses } from "@/data/strategy/evidence";
import { current } from "@/data/strategy/publications";
import { localePath } from "@/lib/i18n";
import { pageMetadata, type PageParams } from "@/lib/seo";

const meta = {
  en: { title: "AI Research Evidence: Benchmarks and Failed Results", description: "Benchmarks, technical records, negative results and hypotheses from OneAI Labs research, each with its method, hardware, baseline and limits." },
  zh: { title: "AI 研究证据：基准测试与失败结果", description: "OneAI Labs 研究的基准测试、技术记录、负面结果与假设，每一项都写明方法、硬件、基线与限制。" }
};
export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/research/evidence", meta);
}
const copy = {
  en: {
    research: "Research", title: "What we measured, and what it does not prove.",
    intro: "Every result on this page was produced and scored by OneAI Labs. No outside party has repeated any of them. We publish them so that readers can see the method, the limits and the failures beside the number.",
    sections: "Sections", links: [["#records", "Records"], ["#hypotheses", "Hypotheses"], ["#publications", "Publications"], ["#gaps", "What is missing"]],
    records: "Records", negative: (n: number, all: number) => `${n} of ${all} are negative results. They changed what we did next.`,
    hypotheses: "Hypotheses we could be wrong about", hypoIntro: "Each comes from the published white paper, with the finding that would refute it. None has been confirmed or refuted yet.", refuted: "Refuted if", read: "Read in the white paper", questions: "Ten research questions are listed in Appendix B",
    publications: "Publications", white: "White paper", whiteMeta: `Version ${current.version}, ${current.dateLabel.en}`, papers: "Research papers", papersText: "None published. No paper has been submitted, accepted or reviewed.", reports: "Technical reports", reportsText: "None published as a separate document. The records above are summaries, not reports.",
    gaps: "What is missing", gapItems: ["No system has passed production acceptance.", "No result has been replicated by an outside party.", "Most of the code is private, so most results cannot be repeated by readers.", "Original run logs were not found for several older results. Those records say so.", "Nearly all speed measurements come from one Apple computer.", "Tests and scoring were usually written by the people who built the system."],
    live: "Looking for the state of the running platform? See Evidence & verification.", contact: "Offer to replicate a result"
  },
  zh: {
    research: "研究", title: "我们测到了什么，它又不能证明什么。",
    intro: "本页的每项结果都由 OneAI Labs 自行产生并评分，尚无外部人员复现。我们公开这些内容，是为了让读者在看到数字的同时，也看到方法、限制与失败。",
    sections: "本页章节", links: [["#records", "记录"], ["#hypotheses", "假设"], ["#publications", "出版物"], ["#gaps", "缺少什么"]],
    records: "记录", negative: (n: number, all: number) => `${all} 条中有 ${n} 条是负面结果，它们改变了我们后续的做法。`,
    hypotheses: "我们可能会错的假设", hypoIntro: "以下假设均出自已发布的白皮书，并写明什么发现会将其推翻。目前均未得到证实，也未被推翻。", refuted: "推翻条件", read: "在白皮书中阅读", questions: "附录 B 列有十个研究问题",
    publications: "出版物", white: "白皮书", whiteMeta: `${current.version} 版，${current.dateLabel.zh}`, papers: "研究论文", papersText: "尚未发表。没有任何论文投稿、录用或经过评审。", reports: "技术报告", reportsText: "尚未发布独立的技术报告。以上记录是摘要，不是报告。",
    gaps: "缺少什么", gapItems: ["没有任何系统通过生产验收。", "没有任何结果由外部人员复现。", "大部分代码未公开，因此读者无法复现大多数结果。", "若干较早的结果未找到原始运行日志，相应记录已经写明。", "几乎所有速度测量都来自同一台 Apple 电脑。", "测试与评分通常由系统的开发者编写。"],
    live: "想了解平台的运行状况？请看“证据与验证”。", contact: "愿意复现某项结果"
  }
} as const;

export default async function EvidenceCenterPage({ params }: PageParams) {
  const { locale } = await params; const t = copy[locale];
  const negative = evidenceRecords.filter((record) => record.kind === "negative").length;
  return <div className={`x-page ev x-${locale}`}>
    <BreadcrumbData locale={locale} trail={[{ name: t.research, path: "/research" }, { name: meta[locale].title, path: "/research/evidence" }]} />
    <header className="ev-hero"><p>{meta[locale].title}</p><h1>{t.title}</h1><div><p>{t.intro}</p>
      <nav aria-label={t.sections}>{t.links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav></div></header>
    <section id="records" aria-labelledby="ev-records"><div className="ev-head"><h2 id="ev-records">{t.records}</h2><p>{t.negative(negative, evidenceRecords.length)}</p></div><EvidenceCenter locale={locale} /></section>
    <section id="hypotheses" className="ev-hypotheses" aria-labelledby="ev-hypotheses"><div className="ev-head"><h2 id="ev-hypotheses">{t.hypotheses}</h2><p>{t.hypoIntro}</p></div>
      <ol>{hypotheses.map((item) => <li key={item.id}><h3>{item.title[locale]}</h3><blockquote>{item.statement[locale]}</blockquote><p><strong>{t.refuted}</strong>{item.refuted[locale]}</p><Link className="x-link" href={`${localePath(locale, "/vision")}${item.href.slice(7)}`}>{t.read}</Link></li>)}</ol>
      <Link className="x-link" href={`${localePath(locale, "/vision")}#appb`}>{t.questions}</Link></section>
    <section id="publications" aria-labelledby="ev-publications"><div className="ev-head"><h2 id="ev-publications">{t.publications}</h2></div>
      <dl className="ev-pubs"><div><dt>{t.white}</dt><dd><Link href={localePath(locale, "/vision")}>{current.title[locale]}</Link><span>{t.whiteMeta}</span></dd></div><div><dt>{t.papers}</dt><dd>{t.papersText}</dd></div><div><dt>{t.reports}</dt><dd>{t.reportsText}</dd></div></dl></section>
    <section id="gaps" className="ev-gaps" aria-labelledby="ev-gaps"><h2 id="ev-gaps">{t.gaps}</h2><div><ul>{t.gapItems.map((item) => <li key={item}>{item}</li>)}</ul>
      <nav aria-label={t.gaps}><Link className="x-button" href={`${localePath(locale, "/contact")}?intent=research`}>{t.contact}</Link><Link className="x-link" href={localePath(locale, "/evidence")}>{t.live}</Link></nav></div></section>
  </div>;
}
