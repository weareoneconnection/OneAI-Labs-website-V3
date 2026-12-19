import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";

const paths = {
  en: { title: "Find your way in", items: [
    { who: "I want to use TheOne", steps: [["What TheOne does", "/theone"], ["Pricing", "/pricing"]] },
    { who: "I run an organisation", steps: [["Agent workflows", "/solutions/agents"], ["Pilot assessment", "/pilot"]] },
    { who: "I do research", steps: [["Research frontiers", "/research"], ["Evidence center", "/research/evidence"]] },
    { who: "I build software", steps: [["Developers", "/developers"], ["OneAI Core", "/core"]] },
    { who: "I want to collaborate", steps: [["Industries", "/industries"], ["Partnership contact", "/contact?intent=partner"]] },
    { who: "I invest", steps: [["Company", "/company"], ["Vision white paper", "/vision"]] }
  ] },
  zh: { title: "找到适合你的入口", items: [
    { who: "我想使用 TheOne", steps: [["TheOne 能做什么", "/theone"], ["定价", "/pricing"]] },
    { who: "我负责一个组织", steps: [["智能体流程", "/solutions/agents"], ["试点评估", "/pilot"]] },
    { who: "我从事研究", steps: [["研究前沿", "/research"], ["研究证据中心", "/research/evidence"]] },
    { who: "我开发软件", steps: [["开发者", "/developers"], ["OneAI Core", "/core"]] },
    { who: "我希望合作", steps: [["产业", "/industries"], ["合作联系", "/contact?intent=partner"]] },
    { who: "我是投资者", steps: [["公司", "/company"], ["愿景白皮书", "/vision"]] }
  ] }
} as const;

export function VisitorPaths({ locale }: { locale: Locale }) {
  const t = paths[locale];
  return <section className="x-paths" aria-labelledby="x-paths-title"><h2 id="x-paths-title">{t.title}</h2>
    <dl>{t.items.map((item) => <div key={item.who}><dt>{item.who}</dt>{item.steps.map(([label, href]) => <dd key={href}><Link href={localePath(locale, href)}>{label}</Link></dd>)}</div>)}</dl>
  </section>;
}
