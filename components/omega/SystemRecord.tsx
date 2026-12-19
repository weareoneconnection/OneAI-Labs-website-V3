import Link from "next/link";
import { MaturityMark } from "@/components/v10/Marks";
import { getEcosystemEntry } from "@/data/ecosystem";
import { evidenceRecords } from "@/data/strategy/evidence";
import { portfolio } from "@/data/strategy/omega";
import { getSystem, maturity } from "@/data/strategy/registry";
import { localePath, type Locale } from "@/lib/i18n";
import { getDuty, portfolioOf, relations } from "@/lib/omega";

const copy = {
  en: { title: "System record", intro: "The same six facts for every system, taken from one register.", place: "Place in the architecture", duty: "Responsibility", never: "Limit", maturity: "Maturity", links: "Connections", evidence: "Technical evidence", boundary: "Current limitations", none: "No connection on record.", noEvidence: "No research record has been published yet.", atlas: "See it in the atlas" },
  zh: { title: "系统档案", intro: "每个系统都用同样六项事实说明，内容出自同一份登记。", place: "在架构中的位置", duty: "职责", never: "边界", maturity: "成熟度", links: "连接状态", evidence: "技术证据", boundary: "当前限制", none: "没有连接记录。", noEvidence: "尚未发布研究记录。", atlas: "在图谱中查看" }
} as const;

/** Read entirely from the registers, so a product page cannot disagree with the atlas. */
export function SystemRecord({ id, locale }: { id: string; locale: Locale }) {
  const t = copy[locale], system = getSystem(id), duty = getDuty(id), kind = portfolioOf(id), links = relations(id, locale);
  const records = evidenceRecords.filter((record) => record.system === id), boundary = getEcosystemEntry(id)?.boundary[locale];
  return <section className={`x-page om-record x-${locale}`} aria-labelledby={`om-record-${id}`}>
    <div className="om-record-head"><h2 id={`om-record-${id}`}>{t.title}</h2><p>{t.intro}</p></div>
    <dl>
      <div><dt>{t.place}</dt><dd>{kind && portfolio[kind][locale]}<span>{system.role[locale]}</span></dd></div>
      {duty && <div><dt>{t.duty}</dt><dd>{duty.duty[locale]}<span>{duty.never[locale]}</span></dd></div>}
      <div><dt>{t.maturity}</dt><dd><MaturityMark value={system.maturity} locale={locale} /><span>{maturity[system.maturity].meaning[locale]}</span></dd></div>
      <div><dt>{t.links}</dt><dd>{links.length ? links.map((group) => <p key={group.status}><span className="x-line" data-connection={group.status}><i aria-hidden="true" />{group.label}</span>{group.systems.map((item) => item.name).join(locale === "zh" ? "、" : ", ")}</p>) : t.none}</dd></div>
      <div><dt>{t.evidence}</dt><dd>{records.length ? <ul>{records.map((record) => <li key={record.id}><Link href={`${localePath(locale, "/research/evidence")}#${record.id}`}>{record.title[locale]}</Link></li>)}</ul> : t.noEvidence}</dd></div>
      {boundary && <div><dt>{t.boundary}</dt><dd>{boundary}</dd></div>}
    </dl>
    <Link className="x-link" href={`${localePath(locale, "/ecosystem")}#strategic`}>{t.atlas}</Link>
  </section>;
}
