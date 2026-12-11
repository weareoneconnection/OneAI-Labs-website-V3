import type { Locale } from "@/lib/i18n";

export type Localized = Record<Locale, string>;
export type PillarId = "intelligence" | "governance" | "execution" | "trust";

export type ArchitecturePillar = {
  id: PillarId;
  number: string;
  name: Localized;
  phrase: Localized;
  explanation: Localized;
  systems: string[];
  detailHref: string;
};

export const architecturePillars: ArchitecturePillar[] = [
  {
    id: "intelligence", number: "01",
    name: { en: "Intelligence", zh: "智能层" },
    phrase: { en: "Access and evaluate", zh: "接入与评测" },
    explanation: {
      en: "OneAI Core provides model access and cost control; OneForge evaluates and governs the capability release lifecycle.",
      zh: "OneAI Core 提供模型接入与成本控制；OneForge 评测并治理能力的发布生命周期。"
    },
    systems: ["OneAI Core", "OneForge"],
    detailHref: "/platform"
  },
  {
    id: "governance", number: "02",
    name: { en: "Cognition & control", zh: "认知与治理层" },
    phrase: { en: "Reason within authority", zh: "在授权边界内思考" },
    explanation: {
      en: "TheOne owns intent, coordination and authority. OneMind is an adjacent research integration, with a read-only knowledge and shadow-evaluation foundation—not a live production cognition claim.",
      zh: "TheOne 管理意图、协同与授权；OneMind 是相邻的研究型认知系统，已建立只读知识和 Shadow 评测接口基础，但不等于生产认知链路已打通。"
    },
    systems: ["TheOne", "OneMind · research interface"],
    detailHref: "/research"
  },
  {
    id: "execution", number: "03",
    name: { en: "Durable execution", zh: "持久执行层" },
    phrase: { en: "Make work continue", zh: "让任务持续推进" },
    explanation: {
      en: "OneMission maintains task state and recovery. OneClaw executes approved actions; local desktop execution is a separate, explicitly authorized surface.",
      zh: "OneMission 负责任务状态与恢复；OneClaw 执行已授权动作，桌面执行则保持独立且明确的权限边界。"
    },
    systems: ["OneMission", "OneClaw"],
    detailHref: "/agent-os"
  },
  {
    id: "trust", number: "04",
    name: { en: "Memory & proof", zh: "记忆与证据层" },
    phrase: { en: "Trace what happened", zh: "追溯每一次结果" },
    explanation: {
      en: "OneField manages scoped context, consent and evidence references. Independent verification is a distinct decision boundary; source memory is not automatically a verified fact.",
      zh: "OneField 维护受限上下文、Consent 与证据引用；独立验证是另外的判定边界，来源记忆不会自动成为已验证事实。"
    },
    systems: ["OneField", "Independent Verifier"],
    detailHref: "/evidence"
  }
];

export const researchTracks: Array<{
  title: string;
  stage: Localized;
  description: Localized;
  boundary: Localized;
}> = [
  {
    title: "OneMind",
    stage: { en: "Integration foundation", zh: "集成基础已建立" },
    description: {
      en: "Cognitive planning, causal reasoning and trusted cognitive execution research. The OneField ↔ OneMind P10.6 protocol is merged with automated tests.",
      zh: "认知规划、因果推理与可信认知执行研究。OneField ↔ OneMind P10.6 协议已合并并通过自动化测试。"
    },
    boundary: {
      en: "Live cross-service consent tests and independent cognitive-benefit evaluation are still required.",
      zh: "真实跨服务 Consent 联调与独立认知收益验证仍待完成。"
    }
  },
  {
    title: "OneGPU",
    stage: { en: "Independent R&D", zh: "独立研发" },
    description: {
      en: "AI compute architecture, software-chip experimentation and future hardware-facing interfaces.",
      zh: "AI 计算架构、软件芯片实验与面向未来硬件的标准接口研究。"
    },
    boundary: {
      en: "OneGPU remains separate from TheOne and OneForge at this stage.",
      zh: "OneGPU 当前独立研发，暂不与 TheOne 或 OneForge 集成。"
    }
  },
  {
    title: "Specialized intelligence",
    stage: { en: "Exploratory systems", zh: "专业智能系统探索" },
    description: {
      en: "OneHack, YiVerse and independent agent research explore specialized analysis and tool use under their own product and safety boundaries.",
      zh: "OneHack、YiVerse 等独立智能体研究探索专业分析与工具使用，保留各自独立的产品和安全边界。"
    },
    boundary: {
      en: "Individual repositories, deployment readiness and integrations must be verified separately.",
      zh: "具体仓库、部署成熟度与集成状态需逐项核验，不统一宣传为已生产上线。"
    }
  }
];
