import type { Locale } from "@/lib/i18n";

export type NavLink = {
  label: Record<Locale,string>;
  href: string;
  hint?: Record<Locale,string>;
  section?: Record<Locale,string>;
};
export type NavEntry = {
  label: Record<Locale,string>;
  href?: string;
  items?: NavLink[];
};

/** V6: five questions, not a directory of every repository. */
export const navEntries: NavEntry[] = [
  {
    label: { en: "Platform", zh: "平台" },
    items: [
      { label: { en: "Architecture", zh: "核心架构" }, href: "/platform", hint: { en: "The operating loop and system boundaries", zh: "完整运行闭环与系统职责" } },
      { label: { en: "TheOne", zh: "TheOne" }, href: "/theone", hint: { en: "Governed personal AI operating system", zh: "受治理的 AI 操作系统" } },
      { label: { en: "OneAI Core", zh: "OneAI Core" }, href: "/core", hint: { en: "Models, routing and commercial control", zh: "模型接入、路由与商业控制" } },
      { label: { en: "OneForge", zh: "OneForge" }, href: "/forge", hint: { en: "Evaluation, approvals and capability releases", zh: "评测、审批与能力发布" } },
      { label: { en: "Agent systems", zh: "Agent 系统" }, href: "/agent-os", hint: { en: "OneMission, OneClaw and governed action", zh: "OneMission、OneClaw 与受控执行" } },
      { label: { en: "OneField", zh: "OneField" }, href: "/field", hint: { en: "Context, consent and linked evidence", zh: "上下文、Consent 与证据关联" } }
    ]
  },
  {
    label: { en: "Products", zh: "产品" },
    items: [
      { label: { en: "All products", zh: "全部产品" }, href: "/products", hint: { en: "Product roles and verified availability", zh: "产品分类与已验证可用性" } },
      { label: { en: "OneAI Construction", zh: "OneAI Construction" }, href: "/construction", hint: { en: "Built-world intelligence", zh: "建筑与基础设施智能" } },
      { label: { en: "OneVideo Studio", zh: "OneVideo Studio" }, href: "/video", hint: { en: "Creative production systems", zh: "创意生产系统" } },
      { label: { en: "Core pricing", zh: "Core 定价" }, href: "/pricing", hint: { en: "Review plans and current terms", zh: "查看套餐与计费说明" } },
      { label: { en: "Enterprise pilot", zh: "企业试点" }, href: "/pilot", hint: { en: "Scoped, governed work", zh: "限定范围的受治理试点" } }
    ]
  },
  { label: { en: "Research", zh: "研究" }, href: "/research" },
  { label: { en: "Developers", zh: "开发者" }, href: "/developers" },
  {
    label: { en: "Company", zh: "公司" },
    items: [
      { label: { en: "About OneAI Labs", zh: "关于 OneAI Labs" }, href: "/company" },
      { label: { en: "Trust Center", zh: "可信与安全" }, href: "/trust" },
      { label: { en: "Evidence", zh: "可验证证据" }, href: "/evidence" },
      { label: { en: "Contact", zh: "联系我们" }, href: "/contact" },
      { label: { en: "Careers", zh: "加入我们" }, href: "/careers" }
    ]
  }
];
