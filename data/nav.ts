import type { Locale } from "@/lib/i18n";

export type NavLink = { label: Record<Locale, string>; href: string; hint?: Record<Locale, string>; section?: Record<Locale, string> };
export type NavEntry = { label: Record<Locale, string>; href?: string; items?: NavLink[] };

export const navEntries: NavEntry[] = [
  { label: { en: "Discover", zh: "探索" }, href: "/" },
  { label: { en: "Technology", zh: "技术" }, items: [
    { label: { en: "Intelligence Atlas", zh: "智能技术图谱" }, href: "/ecosystem" },
    { label: { en: "Architecture", zh: "技术架构" }, href: "/platform", hint: { en: "Boundaries, responsibilities, evidence", zh: "职责边界、体系与证据" } },
    { label: { en: "OneAI Core", zh: "OneAI Core" }, href: "/core" },
    { label: { en: "OneForge", zh: "OneForge" }, href: "/forge" },
    { label: { en: "OneClaw", zh: "OneClaw" }, href: "/oneclaw", hint: { en: "Governed agent execution", zh: "受控智能体执行" } },
    { label: { en: "OneMission", zh: "OneMission" }, href: "/mission", hint: { en: "Mission runtime", zh: "任务运行时" } },
    { label: { en: "OneField", zh: "OneField" }, href: "/field" },
    { label: { en: "Evidence", zh: "证据" }, href: "/evidence" }
  ] },
  { label: { en: "Research", zh: "研究" }, items: [
    { label: { en: "Research frontiers", zh: "研究前沿" }, href: "/research" },
    { label: { en: "OneMind", zh: "OneMind" }, href: "/research/onemind" },
    { label: { en: "OneGPU", zh: "OneGPU" }, href: "/research/onegpu" },
    { label: { en: "AI Recycle OS", zh: "AI Recycle OS" }, href: "/ai-recycle", hint: { en: "Research & development", zh: "正在研发" } },
    { label: { en: "OneHack research", zh: "OneHack 研究" }, href: "/research/onehack" }
  ] },
  { label: { en: "Products", zh: "产品" }, items: [
    { label: { en: "All products", zh: "所有产品" }, href: "/products" },
    { label: { en: "TheOne", zh: "TheOne" }, href: "/theone" },
    { label: { en: "OneAI Construction", zh: "OneAI Construction" }, href: "/construction" },
    { label: { en: "OneAI Bot", zh: "OneAI Bot" }, href: "/oneai-bot", hint: { en: "Independent agent product", zh: "独立智能体产品" } },
    { label: { en: "OneAI Trading OS", zh: "OneAI Trading OS" }, href: "/trading", hint: { en: "Market research and risk", zh: "市场研究与风险复核" } },
    { label: { en: "OneVideo Studio", zh: "OneVideo Studio" }, href: "/video" },
    { label: { en: "OneHack", zh: "OneHack" }, href: "/onehack", hint: { en: "Authorized security research", zh: "授权安全研究" } },
    { label: { en: "Enterprise pilot", zh: "企业试点" }, href: "/pilot" },
    { label: { en: "Pricing", zh: "定价" }, href: "/pricing" }
  ] },
  { label: { en: "Developers", zh: "开发者" }, href: "/developers" },
  { label: { en: "Company", zh: "公司" }, items: [
    { label: { en: "Our story", zh: "关于我们" }, href: "/company" },
    { label: { en: "Vision white paper", zh: "愿景白皮书" }, href: "/vision", hint: { en: "OneAI Labs Ω, version 3.0", zh: "OneAI Labs Ω，3.0 版" } },
    { label: { en: "Trust", zh: "可信与安全" }, href: "/trust" },
    { label: { en: "Careers", zh: "加入我们" }, href: "/careers" },
    { label: { en: "Contact", zh: "联系我们" }, href: "/contact" }
  ] }
];