import type { Locale } from "@/lib/i18n";

/**
 * Strategic content registry. One place for what OneAI Labs is, what it is building and
 * how far each part has come. Pages read from here and must not restate these facts.
 *
 * Product name, link, summary and stage for shipped surfaces stay in data/ecosystem.ts;
 * systems below point to them by id. Research records are in data/strategy/evidence.ts and
 * white paper editions in data/strategy/publications.ts.
 *
 * Facts were checked against the project records on 19 December 2026. Most of those records
 * are private: never add a private path, commit or workflow name to this file.
 */
type T = Record<Locale, string>;

export const identity = {
  name: "OneAI Labs",
  legalNameSource: "docs/COMPANY_REFERENCE.md",
  /** What the company sells today. Used in company facts and structured data. */
  commercial: { en: "Governed AI infrastructure for real-world work.", zh: "面向真实工作的受治理 AI 基础设施。" },
  /** The long-term direction. Never used as a description of what is already delivered. */
  strategic: { en: "Universal Intelligence Infrastructure", zh: "通用智能基础设施" },
  lines: {
    origin: "ONE ORIGIN. INFINITE INTELLIGENCE.",
    verbs: { en: "Think. Compute. Create. Act. Evolve. Connect.", zh: "思考。计算。创造。行动。进化。连接。" },
    vision: { en: "Beyond Intelligence. Toward Connected Civilization.", zh: "超越智能，走向连接的文明。" },
    industry: { en: "One Core. Infinite Industries.", zh: "一个智能核心，无限产业。" }
  }
} as const;

export const officialLinks = {
  waoc: "https://www.weareoneconnection.org/",
  onevideo: "https://www.onevideo.studio/",
  construction: "https://www.oneaiconstruction.com",
  trading: "https://oneaitradingbot.vercel.app/"
} as const;

/** How far one capability has come. Same scale as the white paper. A system as a whole carries the
 * status printed in Appendix A of the published paper, and a test compares the two. Parts of a system
 * may stand higher or lower than the whole, and say so where they are described. */
export const maturityIds = ["verified", "implemented", "research", "planned", "long", "vision"] as const;
export type Maturity = (typeof maturityIds)[number];
export const maturity: Record<Maturity, { label: T; meaning: T }> = {
  verified: { label: { en: "Verified", zh: "已验证" }, meaning: { en: "Measured, or run in production, with a record kept by the project.", zh: "经过测量或在生产中运行，项目留有记录。" } },
  implemented: { label: { en: "Implemented", zh: "已实现" }, meaning: { en: "The code exists and has tests. Use in operation has not been accepted.", zh: "代码已有并带测试，实际运行尚未验收。" } },
  research: { label: { en: "Research", zh: "研发中" }, meaning: { en: "Under experiment. Results are partial and may be reversed.", zh: "正在实验，结果不完整，也可能被推翻。" } },
  planned: { label: { en: "Planned", zh: "计划中" }, meaning: { en: "Designed or switched off by default. Nothing runs.", zh: "只有设计，或默认关闭，没有运行。" } },
  long: { label: { en: "Long-term research", zh: "长期研究" }, meaning: { en: "A research concept with no product and no prototype.", zh: "研究概念，没有产品，也没有原型。" } },
  vision: { label: { en: "Ultimate vision", zh: "终极愿景" }, meaning: { en: "A direction, not a deliverable.", zh: "一种方向，而不是交付物。" } }
};

/** Four different things the word "architecture" can mean on this site. */
export const stageIds = ["current", "research", "target", "vision"] as const;
export type ArchitectureStage = (typeof stageIds)[number];
export const stages: Record<ArchitectureStage, { label: T; text: T }> = {
  current: { label: { en: "Current architecture", zh: "当前架构" }, text: { en: "Seven platform systems with separate duties. Some connections run in production; others are coded and waiting for acceptance.", zh: "七个职责分开的平台系统。部分连接已在生产中运行，其他连接已有代码，等待验收。" } },
  research: { label: { en: "Research architecture", zh: "研究架构" }, text: { en: "Cognition, computing, optimisation and regeneration. They advise or run on their own, and hold no production authority.", zh: "认知、计算、优化与再生研究。它们只提供建议或独立运行，没有生产权限。" } },
  target: { label: { en: "Target architecture", zh: "目标架构" }, text: { en: "The design in which research systems feed governed manufacturing. Most of its links are not connected yet.", zh: "让研究系统进入受治理的制造流程，这是目标设计，其中大部分环节尚未接通。" } },
  vision: { label: { en: "Ultimate vision", zh: "终极愿景" }, text: { en: "Intelligence that helps people, knowledge and the physical world connect. It gives direction and is not a product plan.", zh: "让智能帮助人、知识与物理世界相互连接。它提供方向，不是产品计划。" } }
};

export type System = {
  id: string; name: T; role: T; maturity: Maturity; stage: ArchitectureStage;
  /** Internal path, or an absolute address for something outside this site. */
  href?: string;
  /** True when name, link and stage are also listed in data/ecosystem.ts. */
  listed?: boolean;
};
const same = (name: string): T => ({ en: name, zh: name });

export const systems: readonly System[] = [
  { id: "waoc", name: { en: "WAOC Ω", zh: "WAOC Ω" }, role: { en: "Connected Civilization", zh: "连接的文明" }, maturity: "vision", stage: "vision", href: officialLinks.waoc },
  { id: "labs", name: same("OneAI Labs"), role: identity.strategic, maturity: "vision", stage: "vision", href: "/vision" },
  { id: "theone", name: same("TheOne"), role: { en: "Universal Intelligence Operating System", zh: "通用智能操作系统" }, maturity: "implemented", stage: "current", href: "/theone", listed: true },
  { id: "onemind", name: same("OneMind"), role: { en: "Cognitive Intelligence Engine", zh: "认知智能引擎" }, maturity: "research", stage: "research", href: "/research/onemind", listed: true },
  { id: "onefield", name: same("OneField"), role: { en: "Knowledge & Memory Infrastructure", zh: "知识与记忆基础设施" }, maturity: "implemented", stage: "current", href: "/field", listed: true },
  { id: "onegpu", name: same("OneGPU"), role: { en: "Universal Compute & Graphics Research", zh: "通用计算与图形研究" }, maturity: "research", stage: "research", href: "/research/onegpu", listed: true },
  { id: "oneyi", name: same("OneYi"), role: { en: "Optimization Intelligence Engine", zh: "优化智能引擎" }, maturity: "research", stage: "research", href: "/research/oneyi", listed: true },
  { id: "ai-recycle", name: same("AI Recycle OS"), role: { en: "Digital Asset Regeneration & Model Recomposition", zh: "数字资产再生与模型重组" }, maturity: "research", stage: "research", href: "/ai-recycle", listed: true },
  { id: "oneforge", name: same("OneForge"), role: { en: "Autonomous Software & Capability Manufacturing", zh: "自主软件与能力制造" }, maturity: "implemented", stage: "current", href: "/forge", listed: true },
  { id: "oneai-core", name: same("OneAI Core"), role: { en: "Model access and cost control", zh: "模型接入与成本控制" }, maturity: "implemented", stage: "current", href: "/core", listed: true },
  { id: "onemission", name: same("OneMission"), role: { en: "Durable missions", zh: "持久使命" }, maturity: "implemented", stage: "current", href: "/mission", listed: true },
  { id: "oneclaw", name: same("OneClaw"), role: { en: "Authorised execution", zh: "授权执行" }, maturity: "implemented", stage: "current", href: "/oneclaw", listed: true },
  { id: "onehack", name: same("OneHack"), role: { en: "Authorised security research", zh: "授权安全研究" }, maturity: "implemented", stage: "research", href: "/onehack", listed: true },
  { id: "oneai-bot", name: same("OneAI Bot"), role: { en: "Assistant in messaging", zh: "消息平台中的助手" }, maturity: "implemented", stage: "current", href: "/oneai-bot", listed: true },
  { id: "digital-human", name: same("OneAI Digital Human"), role: { en: "Virtual presence", zh: "虚拟形象" }, maturity: "implemented", stage: "research", href: "/research/embodied-intelligence", listed: true },
  { id: "verifier", name: { en: "Independent Verification", zh: "独立验证" }, role: { en: "Checks results with its own key", zh: "以自有密钥核验结果" }, maturity: "implemented", stage: "current", href: "/evidence", listed: true },
  { id: "evidence-infrastructure", name: { en: "Evidence Infrastructure", zh: "证据基础设施" }, role: { en: "Receipts, lineage and records", zh: "收据、谱系与记录" }, maturity: "verified", stage: "current", href: "/research/evidence" },
  { id: "authorization", name: { en: "Human Authorization", zh: "人类授权" }, role: { en: "A person approves consequential steps", zh: "重要步骤由人批准" }, maturity: "verified", stage: "current", href: "/trust" },
  { id: "privacy", name: { en: "Privacy and Security", zh: "隐私与安全" }, role: { en: "Consent, isolation and least access", zh: "同意、隔离与最小权限" }, maturity: "implemented", stage: "current", href: "/trust" },
  { id: "controlled-release", name: { en: "Controlled Capability Release", zh: "受控能力发布" }, role: { en: "Evaluation, approval and rollback", zh: "评测、批准与回滚" }, maturity: "verified", stage: "current", href: "/forge" },
  { id: "onevideo", name: same("OneVideo"), role: { en: "AI-native cinematic production", zh: "AI 原生影视制作" }, maturity: "implemented", stage: "current", href: "/video", listed: true },
  { id: "construction", name: same("OneAI Construction"), role: { en: "The built world", zh: "建成环境" }, maturity: "implemented", stage: "current", href: "/construction", listed: true },
  { id: "oneai-trading", name: same("OneAI Trading OS"), role: { en: "Market research and risk", zh: "市场研究与风险" }, maturity: "implemented", stage: "current", href: "/trading", listed: true },
  { id: "future-industries", name: { en: "Future Industries", zh: "未来产业" }, role: { en: "An open set, chosen by need", zh: "按需要进入的开放集合" }, maturity: "long", stage: "vision", href: "/industries" },
  { id: "onecomputer", name: same("OneComputer"), role: { en: "AI-native personal computing", zh: "AI 原生个人计算" }, maturity: "long", stage: "vision", href: "/vision#horizons" },
  { id: "onechip", name: same("OneChip"), role: { en: "Computing hardware", zh: "计算硬件" }, maturity: "long", stage: "vision", href: "/vision#horizons" },
  { id: "onerobot", name: same("OneRobot"), role: { en: "Physical embodiment", zh: "物理具身" }, maturity: "long", stage: "vision", href: "/research/embodied-intelligence#physical" },
  { id: "onefactory", name: same("OneFactory"), role: { en: "Physical manufacturing", zh: "物理制造" }, maturity: "long", stage: "vision", href: "/research/embodied-intelligence#manufacturing" }
];
export const getSystem = (id: string): System => {
  const found = systems.find((system) => system.id === id);
  if (!found) throw new Error(`Unknown system: ${id}`);
  return found;
};

/** Strategic grouping. It says what belongs together, not what is connected. */
export type Layer = { id: string; name: T; note: T; systems: readonly string[];
  /** Set on the four layers of the Ω architecture, counted from the top. */
  level?: 1 | 2 | 3 | 4 };
export const layers: readonly Layer[] = [
  { id: "vision", name: { en: "Ultimate vision", zh: "终极愿景" }, note: { en: "Not a product and not a component.", zh: "不是产品，也不是组件。" }, systems: ["waoc"] },
  { id: "company", name: { en: "Strategy", zh: "战略定位" }, note: { en: "The long-term purpose of the company.", zh: "公司的长期使命。" }, systems: ["labs"] },
  { id: "os", level: 1, name: { en: "Intelligence Operating System", zh: "智能操作系统" }, note: { en: "Goals, authority and coordination.", zh: "目标、权限与协调。" }, systems: ["theone"] },
  { id: "engines", level: 2, name: { en: "Foundational Engines", zh: "基础引擎" }, note: { en: "Each engine develops on its own evidence.", zh: "每个引擎依据自己的证据发展。" }, systems: ["onemind", "onefield", "onegpu", "oneyi", "ai-recycle", "oneforge"] },
  { id: "services", level: 3, name: { en: "Runtime Services", zh: "运行服务" }, note: { en: "Where intelligence is used and work is done.", zh: "智能在这里被使用，工作在这里完成。" }, systems: ["oneai-core", "onemission", "oneclaw", "oneai-bot", "digital-human", "onehack"] },
  { id: "trust", name: { en: "Trust and governance", zh: "信任与治理" }, note: { en: "Applies to every layer. Verification belongs to none of the products it checks.", zh: "适用于每一层。验证不属于任何受其核验的产品。" }, systems: ["verifier", "evidence-infrastructure", "authorization", "privacy", "controlled-release"] },
  { id: "industry", level: 4, name: { en: "Industry Intelligence", zh: "产业智能" }, note: { en: "Three products today, with no fixed number.", zh: "目前三个产品，数量不设上限。" }, systems: ["onevideo", "construction", "oneai-trading", "future-industries"] },
  { id: "horizons", name: { en: "Future horizons", zh: "未来视野" }, note: { en: "Research concepts without prototypes.", zh: "尚无原型的研究概念。" }, systems: ["onecomputer", "onechip", "onerobot", "onefactory"] }
];

/** Connections between systems. Grouping never implies one of these. */
export const connectionStatusIds = ["verified", "implemented", "planned", "conceptual"] as const;
export type ConnectionStatus = (typeof connectionStatusIds)[number];
export const connectionStatus: Record<ConnectionStatus, { label: T; meaning: T }> = {
  verified: { label: { en: "Verified integration", zh: "已验证集成" }, meaning: { en: "A production record exists.", zh: "有生产运行记录。" } },
  implemented: { label: { en: "Implemented interface", zh: "已实现接口" }, meaning: { en: "Coded and tested. It may run as advice only or be switched off, and has not been accepted in operation.", zh: "已有代码与测试。可能只提供建议或处于关闭状态，尚未通过运行验收。" } },
  planned: { label: { en: "Planned integration", zh: "计划集成" }, meaning: { en: "Design only, or switched off by default.", zh: "只有设计，或默认关闭。" } },
  conceptual: { label: { en: "Conceptual relationship", zh: "概念关系" }, meaning: { en: "A shared direction. No interface exists.", zh: "方向相关，没有接口。" } }
};
export type Connection = { from: string; to: string; status: ConnectionStatus; carries: T; basis: T };
export const connections: readonly Connection[] = [
  { from: "oneai-core", to: "theone", status: "verified", carries: { en: "Model access", zh: "模型接入" }, basis: { en: "Production record, September 2026.", zh: "2026 年 9 月的生产记录。" } },
  { from: "theone", to: "oneclaw", status: "verified", carries: { en: "Approved actions", zh: "已批准的行动" }, basis: { en: "Production record, September 2026.", zh: "2026 年 9 月的生产记录。" } },
  { from: "theone", to: "onefield", status: "verified", carries: { en: "Signed receipts", zh: "签名收据" }, basis: { en: "Production record, September 2026.", zh: "2026 年 9 月的生产记录。" } },
  { from: "onefield", to: "oneforge", status: "verified", carries: { en: "Approved evidence", zh: "已批准的证据" }, basis: { en: "One approved sample was exported in September 2026. The path works; learning is not shown.", zh: "2026 年 9 月导出过一个已批准样本。路径可用，尚未证明产生学习效果。" } },
  { from: "oneclaw", to: "onefield", status: "implemented", carries: { en: "Task receipts", zh: "任务收据" }, basis: { en: "Coded. Not used in production at the time of the record.", zh: "已有代码。形成记录时尚未在生产中使用。" } },
  { from: "oneforge", to: "oneai-core", status: "implemented", carries: { en: "Released models", zh: "已发布的模型" }, basis: { en: "Coded and not enabled.", zh: "已有代码，尚未启用。" } },
  { from: "theone", to: "onemission", status: "implemented", carries: { en: "Missions", zh: "使命" }, basis: { en: "Shared contract and code. Not reviewed in operation.", zh: "已有共同契约与代码，尚未审查实际运行。" } },
  { from: "theone", to: "verifier", status: "implemented", carries: { en: "Results to check", zh: "待核验的结果" }, basis: { en: "A separately run service signs with its own key. Not yet a mature independent product.", zh: "由单独运行的服务以自有密钥签名，尚不是成熟的独立产品。" } },
  { from: "onefield", to: "onemind", status: "implemented", carries: { en: "Knowledge under consent", zh: "经同意的知识" }, basis: { en: "Read-only protocol with tests. Runs in shadow and is off by default.", zh: "只读协议，带有测试。以影子模式运行，默认关闭。" } },
  { from: "onemind", to: "theone", status: "implemented", carries: { en: "Advice", zh: "建议" }, basis: { en: "Shadow advice that does not affect decisions.", zh: "影子建议，不影响决策。" } },
  { from: "oneyi", to: "onegpu", status: "implemented", carries: { en: "Candidate settings", zh: "候选配置" }, basis: { en: "An opt-in local search. Defaults have not changed.", zh: "需主动开启的本机搜索，默认设置没有改变。" } },
  { from: "ai-recycle", to: "oneforge", status: "planned", carries: { en: "Regenerated candidates", zh: "再生候选" }, basis: { en: "An adapter exists and is off by default.", zh: "已有适配器，默认关闭。" } },
  { from: "ai-recycle", to: "oneclaw", status: "planned", carries: { en: "Isolated tasks", zh: "隔离任务" }, basis: { en: "An adapter exists and is off by default.", zh: "已有适配器，默认关闭。" } },
  { from: "onegpu", to: "oneforge", status: "planned", carries: { en: "Computing engine", zh: "计算引擎" }, basis: { en: "Design only.", zh: "只有设计。" } },
  { from: "oneyi", to: "oneforge", status: "planned", carries: { en: "Optimised candidates", zh: "优化候选" }, basis: { en: "Design only.", zh: "只有设计。" } },
  { from: "onegpu", to: "digital-human", status: "implemented", carries: { en: "Local model responses", zh: "本地模型回复" }, basis: { en: "Merged in December 2026 and tested with a CPU worker and a randomly generated model. Not run on a GPU or accepted.", zh: "2026 年 12 月合并，用 CPU 执行者与随机生成的模型测试过。尚未在 GPU 上运行，也未验收。" } },
  { from: "theone", to: "onehack", status: "implemented", carries: { en: "Authorised source for review", zh: "获授权审查的源代码" }, basis: { en: "Coded on both sides in December 2026. No record of operation was reviewed.", zh: "双方于 2026 年 12 月写入代码，尚未审查运行记录。" } },
  { from: "theone", to: "onevideo", status: "conceptual", carries: { en: "Nothing today", zh: "目前没有" }, basis: { en: "OneVideo runs as a separate product.", zh: "OneVideo 作为独立产品运行。" } },
  { from: "theone", to: "construction", status: "conceptual", carries: { en: "Nothing today", zh: "目前没有" }, basis: { en: "OneAI Construction runs as a separate product.", zh: "OneAI Construction 作为独立产品运行。" } },
  { from: "theone", to: "oneai-trading", status: "conceptual", carries: { en: "Nothing today", zh: "目前没有" }, basis: { en: "OneAI Trading OS runs as a separate product.", zh: "OneAI Trading OS 作为独立产品运行。" } }
];

/** The seven systems that run the platform, and the one thing each must never do. */
export type Duty = { id: string; duty: T; never: T };
export const operating: readonly Duty[] = [
  { id: "oneai-core", duty: { en: "Gives systems access to models, and records use and cost.", zh: "为各系统提供模型接入，并记录用量与成本。" }, never: { en: "Never decides what a user is allowed to do.", zh: "绝不决定用户被允许做什么。" } },
  { id: "theone", duty: { en: "Holds the goal, asks for permission and coordinates the work.", zh: "掌握目标，请求许可，并协调工作。" }, never: { en: "Never extends its own authority.", zh: "绝不扩大自身权限。" } },
  { id: "onemission", duty: { en: "Keeps long-running work alive through failure and restart.", zh: "让长期任务在故障和重启后继续。" }, never: { en: "Never treats an assignment as permission.", zh: "绝不把分派当作授权。" } },
  { id: "oneclaw", duty: { en: "Uses tools and carries out approved actions.", zh: "调用工具，执行已批准的行动。" }, never: { en: "Never acts beyond the approved scope.", zh: "绝不超出批准范围行动。" } },
  { id: "onefield", duty: { en: "Keeps context, consent and receipts.", zh: "保存上下文、同意与收据。" }, never: { en: "Never presents a stored note as a verified fact.", zh: "绝不把保存的记录当作已验证的事实。" } },
  { id: "verifier", duty: { en: "Checks results outside the system that produced them.", zh: "在产生结果的系统之外进行核验。" }, never: { en: "Never verifies its own work.", zh: "绝不核验自己的工作。" } },
  { id: "oneforge", duty: { en: "Trains, evaluates and releases capabilities, with a way back.", zh: "训练、评测并发布能力，且保留退路。" }, never: { en: "Never lets a requester approve their own release.", zh: "绝不允许申请者批准自己的发布。" } }
];

/** The manufacturing loop we are working towards. Each status is the step INTO that stage. */
export type LoopStep = { id: string; name: T; does: T; into?: ConnectionStatus };
export const targetLoop: readonly LoopStep[] = [
  { id: "theone", name: same("TheOne"), does: { en: "States the goal and the limits", zh: "写明目标与限制" } },
  { id: "onemind", name: same("OneMind"), does: { en: "Plans and questions", zh: "规划与质疑" }, into: "implemented" },
  { id: "onefield", name: same("OneField"), does: { en: "Supplies permitted knowledge", zh: "提供获准使用的知识" }, into: "implemented" },
  { id: "ai-recycle", name: same("AI Recycle OS"), does: { en: "Finds and recombines assets", zh: "寻找并重组资产" }, into: "planned" },
  { id: "oneforge", name: same("OneForge"), does: { en: "Trains and evaluates", zh: "训练与评测" }, into: "planned" },
  { id: "onegpu", name: same("OneGPU"), does: { en: "Runs the computation", zh: "执行计算" }, into: "planned" },
  { id: "oneyi", name: same("OneYi"), does: { en: "Searches for better settings", zh: "搜索更好的配置" }, into: "implemented" },
  { id: "verifier", name: { en: "Independent Verification", zh: "独立验证" }, does: { en: "Checks without taking part", zh: "不参与制造，只做核验" }, into: "planned" },
  { id: "authorization", name: { en: "Human Authorization", zh: "人类授权" }, does: { en: "Accepts or refuses", zh: "接受或拒绝" }, into: "planned" },
  { id: "controlled-release", name: { en: "Controlled Release", zh: "受控发布" }, does: { en: "Shadow, canary, rollback", zh: "影子、灰度、回滚" }, into: "implemented" }
];

/** Three directions of growth, from the white paper. */
export type Dimension = { id: "depth" | "breadth" | "physical"; name: T; text: T; path: T[] };
export const dimensions: readonly Dimension[] = [
  { id: "depth", name: { en: "Vertical depth", zh: "纵向深度" }, text: { en: "From applications down through cognition, algorithms and compilers to hardware. Depth gives control over cost and proof.", zh: "从应用向下，经过认知、算法与编译器，直到硬件。越深入，越能掌握成本与证明。" }, path: [{ en: "Application", zh: "应用" }, { en: "Cognition", zh: "认知" }, { en: "Algorithm", zh: "算法" }, { en: "Compiler", zh: "编译器" }, { en: "Hardware", zh: "硬件" }] },
  { id: "breadth", name: { en: "Horizontal expansion", zh: "横向扩展" }, text: { en: "From three products of our own to industries that others build in. Each new field shows which ability is missing.", zh: "从三个自有产品，扩展到由他人建设的产业。每个新领域都会指出还缺少哪种能力。" }, path: [{ en: "Video", zh: "影视" }, { en: "Construction", zh: "建造" }, { en: "Markets", zh: "市场" }, { en: "Open industries", zh: "开放产业" }] },
  { id: "physical", name: { en: "Physical evolution", zh: "物理演进" }, text: { en: "From digital agents to a virtual presence, then machines. The physical world is a verifier that cannot be persuaded.", zh: "从数字智能体到虚拟形象，再到机器。物理世界是一位无法被说服的验证者。" }, path: [{ en: "Digital agent", zh: "数字智能体" }, { en: "Digital human", zh: "数字人" }, { en: "Robot", zh: "机器人" }, { en: "Factory", zh: "工厂" }] }
];

/** Conditions, never dates. Wording follows Chapters 13 and 27 of white paper V4.0. */
export type Horizon = { id: string; name: string; aim: T; entry: T; evidence: T; today: T; maturity: Maturity };
export const horizons: readonly Horizon[] = [
  { id: "onecomputer", name: "OneComputer", maturity: "long", aim: { en: "A personal computer organised around goals that have been verified.", zh: "围绕已验证目标来组织的个人计算机。" }, entry: { en: "An operating layer proven in long use on commercial hardware.", zh: "在商用硬件上经长期使用检验的操作层。" }, evidence: { en: "Independent user studies, and energy measured per verified result.", zh: "独立的用户研究，以及每个已验证结果的实测能耗。" }, today: { en: "No machine and no prototype.", zh: "没有机器，也没有原型。" } },
  { id: "onechip", name: "OneChip", maturity: "long", aim: { en: "Computing hardware for verified workloads, if measurement shows it is needed.", zh: "面向已验证工作负载的计算硬件，前提是测量证明确有需要。" }, entry: { en: "A workload stable for at least a year, a frozen instruction set, and manufacturing partners.", zh: "至少稳定一年的工作负载、冻结的指令集，以及制造伙伴。" }, evidence: { en: "Less energy per correct result on an FPGA than a commercial part.", zh: "在 FPGA 上，每个正确结果的能耗低于商用器件。" }, today: { en: "Circuit designs run in simulation only. No FPGA result and no silicon.", zh: "电路设计只在仿真中运行，没有 FPGA 结果，也没有芯片。" } },
  { id: "onerobot", name: "OneRobot", maturity: "long", aim: { en: "Bounded robotic work under a separate safety system.", zh: "在独立安全系统之下，完成有边界的机器人工作。" }, entry: { en: "Digital humans that disclose what they are, and a laboratory partner with safety competence.", zh: "公开表明自身性质的数字人，以及具备安全能力的实验室合作伙伴。" }, evidence: { en: "Predicted and observed success agree within ten points on real hardware.", zh: "在真实硬件上，预测成功率与观测成功率相差不超过十个百分点。" }, today: { en: "No robot, controller or simulator.", zh: "没有机器人、控制器或仿真器。" } },
  { id: "onefactory", name: "OneFactory", maturity: "long", aim: { en: "Flexible production in which every part carries its own record.", zh: "灵活的生产，每个部件都带有自己的记录。" }, entry: { en: "A bounded process with known failure modes and separate inspection.", zh: "失效模式已知、检验相互独立的有界工艺。" }, evidence: { en: "Independently inspected defects, energy and scrap, compared with a conventional line.", zh: "经独立检验的缺陷、能耗与废料，并与常规产线比较。" }, today: { en: "No factory or production line.", zh: "没有工厂，也没有生产线。" } },
  { id: "waoc", name: "WAOC Ω", maturity: "vision", aim: { en: "People, intelligence, knowledge and the physical world, connected in ways that deserve trust.", zh: "人、智能、知识与物理世界，以值得信任的方式相互连接。" }, entry: { en: "None. It can be practised now, in small ways.", zh: "没有进入条件，现在就可以从小处实践。" }, evidence: { en: "The judgement of those who live with the result.", zh: "与结果共同生活的人所作的评判。" }, today: { en: "A vision held by We Are One Connection. It is not a OneAI Labs product.", zh: "由 We Are One Connection 提出的愿景，不是 OneAI Labs 的产品。" } }
];

export type IndustryProduct = { id: string; sector: T; what: T; parts: readonly { name: T; maturity: Maturity }[]; boundary: T; external: string };
export const industries: readonly IndustryProduct[] = [
  { id: "onevideo", sector: { en: "Film and video", zh: "影视制作" }, what: { en: "Scripts, shots, voices and edits in one production system. Short drama is the first format it can finish.", zh: "把剧本、镜头、声音与剪辑放进同一套制作系统。短剧是它最先能够完成的形式。" }, external: officialLinks.onevideo,
    parts: [{ name: { en: "Short-drama production", zh: "短剧制作" }, maturity: "implemented" }, { name: { en: "Editing after generation", zh: "成片后剪辑" }, maturity: "implemented" }, { name: { en: "Multi-agent film crew", zh: "多智能体剧组" }, maturity: "planned" }],
    boundary: { en: "Pictures come from outside video models. Professional film production has not been accepted.", zh: "画面由外部视频模型生成，尚未通过专业影视制作验收。" } },
  { id: "construction", sector: { en: "The built world", zh: "建成环境" }, what: { en: "Construction OS handles documents, engineering knowledge and site workflows. Construction Twin links building models, schedules and evidence.", zh: "Construction OS 处理文档、工程知识与现场流程；Construction Twin 连接建筑模型、进度与证据。" }, external: officialLinks.construction,
    parts: [{ name: { en: "Documents and RFI workflows", zh: "文档与 RFI 流程" }, maturity: "implemented" }, { name: { en: "BIM, 4D schedule and evidence", zh: "BIM、4D 进度与证据" }, maturity: "implemented" }, { name: { en: "Calibrated forecasts", zh: "经校准的预测" }, maturity: "research" }],
    boundary: { en: "Risk forecasts are not calibrated and are not for contractual use.", zh: "风险预测尚未校准，不可用于合同。" } },
  { id: "oneai-trading", sector: { en: "Market research", zh: "市场研究" }, what: { en: "Market briefs, risk review and strategy evaluation for people who keep their own records.", zh: "市场简报、风险复核与策略评估，供自行保留记录的人使用。" }, external: officialLinks.trading,
    parts: [{ name: { en: "Research and risk review", zh: "研究与风险复核" }, maturity: "implemented" }, { name: { en: "Strategy evaluation", zh: "策略评估" }, maturity: "research" }, { name: { en: "Controlled trading research", zh: "受控交易研究" }, maturity: "research" }],
    boundary: { en: "Preview. Orders are simulated by default, and backtests showed no advantage after costs. Not investment advice.", zh: "预览阶段。默认模拟下单，回测在扣除成本后没有优势。不构成投资建议。" } }
];
/** Examples of where an open architecture could be used. Nothing has been built. */
export const futureIndustries: readonly T[] = [
  { en: "Healthcare", zh: "医疗" }, { en: "Education", zh: "教育" }, { en: "Manufacturing", zh: "制造" }, { en: "Energy", zh: "能源" },
  { en: "Agriculture", zh: "农业" }, { en: "Logistics", zh: "物流" }, { en: "Scientific research", zh: "科学研究" }, { en: "Fields not yet named", zh: "尚未命名的领域" }
];
export const entryTest: readonly T[] = [
  { en: "Is there a real and recurring need?", zh: "是否存在真实且反复出现的需要？" },
  { en: "Can someone other than us verify success?", zh: "成功能否由我们之外的人验证？" },
  { en: "Are the legal and professional conditions understood?", zh: "法律与专业条件是否清楚？" },
  { en: "Is there a partner who carries domain responsibility?", zh: "是否有承担领域责任的伙伴？" },
  { en: "Does the shared core do enough of the work?", zh: "共享核心是否完成了足够多的工作？" }
];

/** Ways of making a capability that are often confused with one another. */
export const manufacturingTerms: readonly { name: T; what: T; today: T; maturity: Maturity }[] = [
  { name: { en: "Model routing", zh: "模型路由" }, what: { en: "Sends a request to one existing model.", zh: "把请求交给某个现有模型。" }, today: { en: "In use at OneAI Core.", zh: "在 OneAI Core 中使用。" }, maturity: "verified" },
  { name: { en: "Multi-model collaboration", zh: "多模型协作" }, what: { en: "Several models answer and check one another. No model changes.", zh: "多个模型作答并相互核对，模型本身不变。" }, today: { en: "Under test in OneMind.", zh: "在 OneMind 中测试。" }, maturity: "research" },
  { name: { en: "Distillation", zh: "知识蒸馏" }, what: { en: "Trains a smaller model on the output of others.", zh: "用其他模型的输出训练较小的模型。" }, today: { en: "Pipeline code only. No accepted result.", zh: "只有流程代码，没有通过验收的结果。" }, maturity: "research" },
  { name: { en: "Weight merging", zh: "权重合并" }, what: { en: "Combines the parameters of compatible models.", zh: "合并相容模型的参数。" }, today: { en: "Run on small synthetic tensors. No real large-model merge.", zh: "只在小型合成张量上运行，没有真实的大模型合并。" }, maturity: "research" },
  { name: { en: "Adapter training", zh: "适配器训练" }, what: { en: "Adds a small trained part to an existing model.", zh: "在现有模型上增加一个经过训练的小部件。" }, today: { en: "Run on cloud GPUs. One candidate was refused; another awaits review.", zh: "已在云端 GPU 上运行。一个候选被拒绝，另一个等待审阅。" }, maturity: "verified" },
  { name: { en: "Training a new model", zh: "训练全新模型" }, what: { en: "Learns all parameters from the beginning.", zh: "从头学习全部参数。" }, today: { en: "Not done.", zh: "没有进行。" }, maturity: "long" }
];

export type Genesis = { id: "software" | "model" | "computing"; name: T; question: T; now: T; next: T; maturity: Maturity; systems: readonly string[] };
export const genesis: readonly Genesis[] = [
  { id: "software", name: { en: "Software Genesis", zh: "软件创生" }, question: { en: "Can existing software become better software?", zh: "现有软件能否成为更好的软件？" }, now: { en: "Restricted Python functions are extracted, recombined and tested in isolation, with signed results.", zh: "提取受限的 Python 函数，重组后隔离测试，并对结果签名。" }, next: { en: "Larger authorised projects, with tests written by others.", zh: "更大的获授权项目，测试由他人编写。" }, maturity: "implemented", systems: ["ai-recycle", "oneclaw"] },
  { id: "model", name: { en: "Model Genesis", zh: "模型创生" }, question: { en: "Can existing models yield a new ability?", zh: "现有模型能否产生新的能力？" }, now: { en: "Governed adapter training works and can refuse a weak candidate. No new ability has been shown.", zh: "受治理的适配器训练可以运行，也能拒绝较弱的候选。尚未证明产生新能力。" }, next: { en: "One gain that an outside party repeats.", zh: "取得一次由外部复现的增益。" }, maturity: "research", systems: ["oneforge", "ai-recycle"] },
  { id: "computing", name: { en: "Computing Genesis", zh: "计算创生" }, question: { en: "Can a computing engine improve itself?", zh: "计算引擎能否改进自身？" }, now: { en: "OneYi proposes settings for OneGPU. Two faster ones were found and refused, because the checks did not pass.", zh: "OneYi 为 OneGPU 提出配置。曾找到两个更快的配置，因检查未通过而被拒绝。" }, next: { en: "The same gain on machines that were not used for tuning.", zh: "在未用于调优的机器上得到同样的增益。" }, maturity: "research", systems: ["onegpu", "oneyi"] }
];

/** One spelling for each term, in both languages. Tests check the Chinese pages against it. */
export const terminology: readonly { en: string; zh: string; note?: T }[] = [
  { en: "Universal Intelligence Infrastructure", zh: "通用智能基础设施" },
  { en: "Universal Intelligence OS", zh: "通用智能操作系统" },
  { en: "Connected Civilization", zh: "连接的文明" },
  { en: "Autonomous Optimization Intelligence", zh: "自主优化智能" },
  { en: "AI-Native Cinematic Production Platform", zh: "AI 原生影视制作平台" },
  { en: "Digital Asset Regeneration", zh: "数字资产再生" },
  { en: "Governed Intelligence Capability Manufacturing", zh: "受治理的智能能力制造" },
  { en: "Embodied Intelligence", zh: "具身智能" },
  { en: "Verification-bounded evolution", zh: "验证有界进化" },
  { en: "Generation test", zh: "创生检验" },
  { en: "Digital twin", zh: "数字孪生" },
  { en: "Rollback", zh: "回滚" }
];
