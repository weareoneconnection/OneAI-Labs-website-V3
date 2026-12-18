import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";

const paths = {
  en: { title: "Find your way in", items: [
    { who: "I build software", steps: [["Documentation", "/developers"], ["Products", "/products"], ["Pricing", "/pricing"]] },
    { who: "I run an organisation", steps: [["Industries", "/industries"], ["Agent workflows", "/solutions/agents"], ["Pilot assessment", "/pilot"]] },
    { who: "I do research", steps: [["Research frontiers", "/research"], ["Evidence center", "/research/evidence"], ["Research contact", "/contact?intent=research"]] },
    { who: "I invest or partner", steps: [["Company", "/company"], ["White paper", "/vision"], ["Partnership contact", "/contact?intent=partner"]] }
  ] },
  zh: { title: "找到适合你的入口", items: [
    { who: "我开发软件", steps: [["开发文档", "/developers"], ["产品", "/products"], ["定价", "/pricing"]] },
    { who: "我负责一个组织", steps: [["产业", "/industries"], ["智能体流程", "/solutions/agents"], ["试点评估", "/pilot"]] },
    { who: "我从事研究", steps: [["研究前沿", "/research"], ["研究证据中心", "/research/evidence"], ["研究联系", "/contact?intent=research"]] },
    { who: "我投资或寻求合作", steps: [["公司", "/company"], ["愿景白皮书", "/vision"], ["合作联系", "/contact?intent=partner"]] }
  ] }
} as const;

export function VisitorPaths({ locale }: { locale: Locale }) {
  const t = paths[locale];
  return <section className="x-paths" aria-labelledby="x-paths-title"><h2 id="x-paths-title">{t.title}</h2>
    <dl>{t.items.map((item) => <div key={item.who}><dt>{item.who}</dt>{item.steps.map(([label, href]) => <dd key={href}><Link href={localePath(locale, href)}>{label}</Link></dd>)}</div>)}</dl>
  </section>;
}
