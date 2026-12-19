import type { Locale } from "@/lib/i18n";

export type NavLink = { label: Record<Locale, string>; href: string; hint?: Record<Locale, string>; section?: Record<Locale, string> };
export type NavEntry = { label: Record<Locale, string>; href?: string; items?: NavLink[] };

export const navEntries: NavEntry[] = [
  { label: { en: "Discover", zh: "探索" }, href: "/" },
  { label: { en: "Technology", zh: "技术" }, items: [
    { label: { en: "Intelligence Atlas", zh: "智能技术图谱" }, href: "/ecosystem", hint: { en: "What runs, and what is planned", zh: "哪些在运行，哪些在计划" } },
    { label: { en: "Architecture", zh: "技术架构" }, href: "/platform" },
    { label: { en: "OneAI Core", zh: "OneAI Core" }, href: "/core" },
    { label: { en: "OneForge", zh: "OneForge" }, href: "/forge" },
    { label: { en: "OneClaw", zh: "OneClaw" }, href: "/oneclaw" },
    { label: { en: "OneMission", zh: "OneMission" }, href: "/mission" },
    { label: { en: "OneField", zh: "OneField" }, href: "/field" },
    { label: { en: "Evidence & verification", zh: "证据与验证" }, href: "/evidence" }
  ] },
  { label: { en: "Research", zh: "研究" }, items: [
    { label: { en: "Research frontiers", zh: "研究前沿" }, href: "/research" },
    { label: { en: "OneMind", zh: "OneMind" }, href: "/research/onemind" },
    { label: { en: "OneGPU", zh: "OneGPU" }, href: "/research/onegpu" },
    { label: { en: "OneYi", zh: "OneYi" }, href: "/research/oneyi" },
    { label: { en: "AI Recycle OS", zh: "AI Recycle OS" }, href: "/ai-recycle", hint: { en: "Research & development", zh: "正在研发" } },
    { label: { en: "OneHack research", zh: "OneHack 研究" }, href: "/research/onehack" },
    { label: { en: "Embodied intelligence", zh: "具身智能" }, href: "/research/embodied-intelligence" },
    { label: { en: "Research evidence center", zh: "研究证据中心" }, href: "/research/evidence" },
    { label: { en: "Articles", zh: "文章" }, href: "/insights" }
  ] },
  { label: { en: "Products", zh: "产品" }, items: [
    { label: { en: "All products", zh: "所有产品" }, href: "/products" },
    { label: { en: "TheOne", zh: "TheOne" }, href: "/theone" },
    { label: { en: "OneVideo", zh: "OneVideo" }, href: "/video" },
    { label: { en: "OneAI Construction", zh: "OneAI Construction" }, href: "/construction" },
    { label: { en: "OneAI Trading OS", zh: "OneAI Trading OS" }, href: "/trading", hint: { en: "Market research and risk", zh: "市场研究与风险复核" } },
    { label: { en: "OneAI Bot", zh: "OneAI Bot" }, href: "/oneai-bot" },
    { label: { en: "OneHack", zh: "OneHack" }, href: "/onehack", hint: { en: "Authorized security research", zh: "授权安全研究" } },
    { label: { en: "Industries", zh: "产业" }, href: "/industries" },
    { label: { en: "Enterprise pilot", zh: "企业试点" }, href: "/pilot" },
    { label: { en: "Pricing", zh: "定价" }, href: "/pricing" }
  ] },
  { label: { en: "Developers", zh: "开发者" }, href: "/developers" },
  { label: { en: "Company", zh: "公司" }, items: [
    { label: { en: "Our story", zh: "关于我们" }, href: "/company" },
    { label: { en: "Vision white paper", zh: "愿景白皮书" }, href: "/vision", hint: { en: "OneAI Labs Ω, version 4.0", zh: "OneAI Labs Ω，4.0 版" } },
    { label: { en: "Trust", zh: "可信与安全" }, href: "/trust" },
    { label: { en: "Careers", zh: "加入我们" }, href: "/careers" },
    { label: { en: "Contact", zh: "联系我们" }, href: "/contact" }
  ] }
];