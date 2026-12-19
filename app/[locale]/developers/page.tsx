import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DeveloperSection } from "@/components/sections/DeveloperSection";
import { site } from "@/lib/constants";
import { localePath } from "@/lib/i18n";
import { pageMetadata, type PageParams } from "@/lib/seo";

const copy = {
  en: {
    eyebrow: "DEVELOPERS / BUILD WHAT COMES NEXT", title: "Intelligence is\na building material.",
    intro: "Explore the OneAI commercial API. Structured generation, model gateway calls and model discovery are separate tools for building practical experiences.",
    docs: "Explore the documentation", core: "Explore OneAI Core",
    interface: "INTERFACES", api: ["/v1/generate", "/v1/chat/completions", "/v1/models"], note: "Review current API contracts, access requirements and supported models in the documentation."
  },
  zh: {
    eyebrow: "开发者 / 构建下一代智能", title: "让智能成为\n创造的基础。",
    intro: "探索 OneAI 商业 API。结构化生成、模型网关调用与模型目录发现，让开发者创造真正实用的智能体验。",
    docs: "探索开发文档", core: "了解 OneAI Core",
    interface: "接口", api: ["/v1/generate", "/v1/chat/completions", "/v1/models"], note: "接口约定、访问权限与支持的模型请以最新开发者文档为准。"
  }
} as const;

export async function generateMetadata({ params }: PageParams) {
  const { locale } = await params;
  return pageMetadata(locale, "/developers", {
    en: { title: "LLM API for Developers: Generation, Chat and Models", description: "Explore OneAI API interfaces for generation, chat completion and model discovery." },
    zh: { title: "面向开发者的大模型 API：生成、对话与模型目录", description: "探索 OneAI API 的生成、对话与模型目录接口。" }
  });
}

export default async function DevelopersPage({ params }: PageParams) {
  const { locale } = await params; const t = copy[locale];
  return <>
    <header className="v7-developer-hero">
      <div><p className="v7-deep-eyebrow">{t.eyebrow}</p><h1>{t.title.split("\n").map((part,i)=><span key={i}>{part}</span>)}</h1><p className="v7-developer-intro">{t.intro}</p>
      <div className="v7-developer-actions"><a href={site.docsUrl}>{t.docs}<ArrowUpRight size={18}/></a><Link href={localePath(locale,"/core")}>{t.core}<ArrowUpRight size={18}/></Link></div></div>
      <div className="v7-developer-terminal" aria-label={t.interface}><div className="v7-terminal-title"><span>ONEAI / API</span><span>REST · V1</span></div><p>{t.interface}</p>{t.api.map((route,i)=><div className="v7-terminal-row" key={route}><span>0{i+1}</span><code>{route}</code><ArrowUpRight size={15}/></div>)}<small>{t.note}</small></div>
    </header>
    <div className="v7-developer-body"><DeveloperSection locale={locale} /></div>
  </>;
}
