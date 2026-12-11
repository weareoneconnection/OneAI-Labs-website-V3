import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/constants";
import { localePath, type Locale } from "@/lib/i18n";

const content = {
  en: {
    statement: "Building what comes after AI.",
    intro: "Research, technology and products for a world shaped by intelligence.",
    explore: "Explore", platform: "Technology", research: "Research", products: "Products", developers: "Developers",
    company: "Company", about: "About", trust: "Trust & evidence", careers: "Careers", contact: "Contact",
    connect: "A conversation can change what comes next.", action: "Get in touch",
    legal: "Legal", privacy: "Privacy", terms: "Terms", rights: "All rights reserved.",
    networkEyebrow: "BEYOND THE LAB", networkTitle: "Part of a wider connected world.",
    waocLabel: "WAOC", waocText: "Explore the wider connection ecosystem.",
    manifestoLabel: "We Are One Connection", manifestoText: "Explore the manifesto and the philosophy of connection."
  },
  zh: {
    statement: "探索人工智能之后的世界。",
    intro: "以研究、技术与产品，探索智能塑造未来的无限可能。",
    explore: "探索", platform: "技术", research: "研究", products: "产品", developers: "开发者",
    company: "公司", about: "关于我们", trust: "可信与证据", careers: "加入我们", contact: "联系",
    connect: "每一次交流，都可能成为下一段旅程的起点。", action: "联系我们",
    legal: "法律", privacy: "隐私", terms: "条款", rights: "保留所有权利。",
    networkEyebrow: "超越实验室", networkTitle: "连接更广阔的世界。",
    waocLabel: "WAOC", waocText: "探索更广泛的连接生态。",
    manifestoLabel: "We Are One Connection", manifestoText: "探索连接宣言与共同的理念。"
  }
} as const;

export function Footer({ locale }: { locale: Locale }) {
  const t = content[locale];
  const link = (label: string, path: string) => <Link href={localePath(locale,path)}>{label}</Link>;
  return <footer className="v7-footer">
    <div className="v7-footer-lead">
      <span className="v7-footer-eyebrow">ONEAI LABS / BEYOND INTELLIGENCE</span>
      <h2>{t.statement}</h2>
      <p>{t.intro}</p>
      <Link href={localePath(locale,"/contact")} className="v7-footer-cta">{t.action}<ArrowUpRight size={19} aria-hidden="true"/></Link>
    </div>
    <div className="v7-footer-bottom">
      <div className="v7-footer-identity"><strong>OneAI Labs</strong><p>{site.legalName}<br/>{site.registrationNo}</p><p>{t.connect}</p></div>
      <nav aria-label={t.explore}><h3>{t.explore}</h3>{link(t.platform,"/platform")}{link(t.research,"/research")}{link(t.products,"/products")}{link(t.developers,"/developers")}</nav>
      <nav aria-label={t.company}><h3>{t.company}</h3>{link(t.about,"/company")}{link(t.trust,"/trust")}{link(t.careers,"/careers")}{link(t.contact,"/contact")}</nav>
      <nav aria-label={t.legal}><h3>{t.legal}</h3>{link(t.privacy,"/privacy")}{link(t.terms,"/terms")}<a href={site.docsUrl}>Core Docs</a></nav>
    </div>
    <section className="v73-network-footer" aria-labelledby="v73-network-title">
      <div className="v73-network-label">
        <p>{locale === "zh" ? "连接生态 / 理念" : "ECOSYSTEM / PHILOSOPHY"}</p>
        <h2 id="v73-network-title">{locale === "zh" ? "智能之外，连接世界。" : "Intelligence, in connection."}</h2>
      </div>
      <nav className="v73-network-links" aria-label={locale === "zh" ? "关联网站" : "Related destinations"}>
        <a href="https://www.waoc.io/" target="_blank" rel="noopener noreferrer">
          <span><strong>WAOC</strong><small>{locale === "zh" ? "连接与协调网络" : "The connection network"}</small></span>
          <ArrowUpRight size={19} aria-hidden="true" />
        </a>
        <a href="https://www.weareoneconnection.org/" target="_blank" rel="noopener noreferrer">
          <span><strong>We Are One Connection</strong><small>{locale === "zh" ? "理念与连接宣言" : "The manifesto of connection"}</small></span>
          <ArrowUpRight size={19} aria-hidden="true" />
        </a>
      </nav>
    </section>
    <div className="v7-footer-fine"><span>© {new Date().getFullYear()} OneAI Labs. {t.rights}</span><a href={`mailto:${site.email}`}>{site.email}</a><span>INTELLIGENCE / RESEARCH / REALITY</span></div>
  </footer>;
}
