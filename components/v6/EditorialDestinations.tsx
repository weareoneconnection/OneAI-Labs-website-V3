import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { localePath, type Locale } from "@/lib/i18n";

const text = {
  en: {
    eyebrow: "BEYOND THE OVERVIEW",
    title: "Go as deep as you need.",
    note: "The homepage is the thesis. The details live where they belong.",
    paths: [
      { id: "01", name: "Products", hint: "Working interfaces and applied systems", href: "/products" },
      { id: "02", name: "Research", hint: "Cognition, compute and next frontiers", href: "/research" },
      { id: "03", name: "Trust", hint: "Evidence, controls and honest limits", href: "/trust" },
      { id: "04", name: "Developers", hint: "APIs, integrations and documentation", href: "/developers" }
    ]
  },
  zh: {
    eyebrow: "深入探索",
    title: "重要的细节，留给专属页面。",
    note: "首页呈现核心主张，产品、研究、信任与开发能力在各自页面深入展开。",
    paths: [
      { id: "01", name: "产品", hint: "真实产品界面与行业系统", href: "/products" },
      { id: "02", name: "研究", hint: "认知、计算与前沿探索", href: "/research" },
      { id: "03", name: "可信验证", hint: "证据、治理与能力边界", href: "/trust" },
      { id: "04", name: "开发者", hint: "API、集成和技术文档", href: "/developers" }
    ]
  }
} as const;

export function EditorialDestinations({ locale }: { locale: Locale }) {
  const t = text[locale];
  return (
    <section className="v6-destinations" aria-labelledby="v6-destinations-heading">
      <div className="site-shell-wide">
        <div className="v6-destinations-intro">
          <div>
            <p className="v6-eyebrow">{t.eyebrow}</p>
            <h2 id="v6-destinations-heading">{t.title}</h2>
          </div>
          <p>{t.note}</p>
        </div>
        <div className="v6-destination-grid">
          {t.paths.map((path) => (
            <Link key={path.id} href={localePath(locale, path.href)} className="v6-destination">
              <span className="v6-destination-number">{path.id}</span>
              <span className="v6-destination-copy"><strong>{path.name}</strong><span>{path.hint}</span></span>
              <ArrowUpRight size={21} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
