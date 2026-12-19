import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";

/** V8.2: factual corporate signature, no repeated marketing hero.
 * WAOC and the manifesto live in the homepage's ConnectedFuture chapter.
 */
const content = {
  en: { intro:"Research. Technology. Products.", explore:"Explore", platform:"Technology", research:"Research",
    products:"Products", developers:"Developers", company:"Company", vision:"Vision white paper", about:"About", trust:"Trust & evidence", atlas:"Intelligence Atlas", records:"Research evidence", articles:"Articles",
    careers:"Careers", contact:"Contact", legal:"Legal", privacy:"Privacy", terms:"Terms", rights:"All rights reserved.",
    question:"Build what comes next.", action:"Contact us" },
  zh: { intro:"研究 · 技术 · 产品", explore:"探索", platform:"技术", research:"研究",
    products:"产品", developers:"开发者", company:"公司", vision:"愿景白皮书", about:"关于我们", trust:"可信与证据", atlas:"智能技术图谱", records:"研究证据", articles:"文章",
    careers:"加入我们", contact:"联系", legal:"法律", privacy:"隐私", terms:"条款", rights:"保留所有权利。",
    question:"共同创造未来。", action:"联系我们" }
} as const;

export function Footer({locale}:{locale:Locale}) {
  const t=content[locale];
  const link=(label:string,path:string)=><Link href={localePath(locale,path)}>{label}</Link>;
  return <footer className="v7-footer v82-signature-footer">
    <div className="v7-footer-bottom">
      <div className="v7-footer-identity">
        <div className="oneai-official-footer-lockup"><img src="/brand/oneai-v4.1-horizontal-white.svg" alt="ONEAI LABS" width={240} height={56} /></div>
        <p className="oneai-brand-motto">ONE ORIGIN. INFINITE INTELLIGENCE.</p>
        <p>{t.intro}</p>
        <p>{site.legalName}<br/>{site.registrationNo}</p>
        <Link className="v82-footer-contact" href={localePath(locale,"/contact")}>{t.action}<ArrowUpRight size={16} aria-hidden="true"/></Link>
      </div>
      <nav aria-label={t.explore}><h3>{t.explore}</h3>{link(t.atlas,"/ecosystem")}{link(t.platform,"/platform")}{link(t.research,"/research")}{link(t.records,"/research/evidence")}{link(t.articles,"/insights")}{link(t.products,"/products")}{link(t.developers,"/developers")}</nav>
      <nav aria-label={t.company}><h3>{t.company}</h3>{link(t.about,"/company")}{link(t.vision,"/vision")}{link(t.trust,"/trust")}{link(t.careers,"/careers")}{link(t.contact,"/contact")}</nav>
      <nav aria-label={t.legal}><h3>{t.legal}</h3>{link(t.privacy,"/privacy")}{link(t.terms,"/terms")}<a href={site.docsUrl}>Core Docs</a></nav>
    </div>
    <div className="v7-footer-fine">
      <span>© {new Date().getFullYear()} OneAI Labs. {t.rights}</span>
      <a href={`mailto:${site.email}`}>{site.email}</a>
      <div className="flex flex-wrap gap-5">
        <a href={site.waocUrl} target="_blank" rel="noopener noreferrer">We Are One Connection</a>
        <a href="https://x.com/WAOConnectOne" target="_blank" rel="noopener noreferrer">{locale === "zh" ? "OneAI Labs 官方 X" : "OneAI Labs on X"}</a>
        <a href="https://t.me/WAOCGlobalCommunity" target="_blank" rel="noopener noreferrer">{locale === "zh" ? "Telegram 社群" : "Telegram Community"}</a>
      </div>
      <span>ONE ORIGIN. INFINITE INTELLIGENCE.</span>
    </div>
  </footer>;
}
