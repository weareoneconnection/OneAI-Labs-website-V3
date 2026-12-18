import type { Locale } from "@/lib/i18n";

/** Editorial taxonomy, never a live integration or production-topology registry.
 * A stage is an editorial evidence boundary, not a certification or deploy signal.
 */
export type EcosystemCategory = "platform" | "product" | "research";
export type Localized = Record<Locale, string>;
export type EcosystemEntry = {
  id: string;
  name: string;
  category: EcosystemCategory;
  group: "core" | "execution" | "applied" | "frontier";
  href: string;
  summary: Localized;
  stage: Localized;
  boundary: Localized;
  evidenceHref?: string;
  researchHref?: string;
  featured?: boolean;
};

export const ecosystemEntries: readonly EcosystemEntry[] = [
  { id:"oneai-core", name:"OneAI Core", category:"platform", group:"core", href:"/core",
    summary:{en:"Model access, routing and platform services.",zh:"模型接入、路由与平台服务。"},
    stage:{en:"Platform capability",zh:"平台能力"}, boundary:{en:"Production scope and model availability require current verification.",zh:"生产范围和模型可用性需核查实际部署。"} },
  { id:"oneforge", name:"OneForge", category:"platform", group:"core", href:"/forge", evidenceHref:"/evidence",
    summary:{en:"Capability evaluation, release policies and control-plane research.",zh:"能力评测、发布治理与控制平面研究。"},
    stage:{en:"Platform development",zh:"平台研发"}, boundary:{en:"Metrics and live integration must be sourced from current deployments.",zh:"指标及真实集成应以当前部署证据为准。"} },
  { id:"theone", name:"TheOne", category:"product", group:"core", href:"/theone", featured:true,
    summary:{en:"An intelligence workspace for goals, coordination and governed action.",zh:"面向目标、协同与授权行动的智能工作空间。"},
    stage:{en:"Product",zh:"产品"},boundary:{en:"Features and external action permissions vary by deployment.",zh:"实际功能与外部操作权限以部署版本为准。"} },
  { id:"onemission", name:"OneMission", category:"platform", group:"execution", href:"/mission",
    summary:{en:"Durable task state, orchestration and recovery.",zh:"持久任务状态、编排与恢复。"},
    stage:{en:"Platform capability",zh:"平台能力"},boundary:{en:"End-to-end behavior requires integration evidence.",zh:"端到端能力需提供实际集成证据。"} },
  { id:"oneclaw", name:"OneClaw", category:"platform", group:"execution", href:"/oneclaw",
    summary:{en:"Approved tool use and controlled execution surfaces.",zh:"授权工具调用与受控执行界面。"},
    stage:{en:"Execution system",zh:"执行系统"},boundary:{en:"Every external action remains permission-scoped.",zh:"任何外部操作均应遵守明确授权边界。"} },
  { id:"onefield", name:"OneField", category:"platform", group:"execution", href:"/field", evidenceHref:"/evidence",
    summary:{en:"Scoped context, trusted memory interfaces and evidence references.",zh:"受限上下文、可信记忆接口及证据引用。"},
    stage:{en:"Integration foundation",zh:"集成基础"},boundary:{en:"Stored context is not automatically independently verified truth.",zh:"持久记忆并不自动代表独立验证的事实。"} },
  { id:"oneai-bot", name:"OneAI Bot", category:"product", group:"execution", href:"/oneai-bot",
    summary:{en:"An independent agent assistant project focused on governed multi-step tasks and reliable execution.",zh:"独立的智能体助手研发项目，探索受治理的多步骤任务与可靠执行。"},
    stage:{en:"Independent product development",zh:"独立产品研发中"},boundary:{en:"Deployment availability, autonomy and external integrations depend on the reviewed release; no live connection is assumed.",zh:"实际部署、自主执行范围和外部集成以经验证的版本为准，不默认存在生产连接。"} },
  { id:"oneai-trading", name:"OneAI Trading OS", category:"product", group:"applied", href:"/trading",
    summary:{en:"AI-assisted market research, risk review and trading-journal workflows.",zh:"AI 辅助市场研究、风险复核与交易日志工作流。"},
    stage:{en:"Research-oriented product",zh:"研究型产品"},boundary:{en:"No investment recommendations, guaranteed outcomes or autonomous trade execution are asserted.",zh:"不提供投资建议，不承诺收益，也不宣称已具备自主交易执行能力。"} },
  { id:"onevideo", name:"OneVideo", category:"product", group:"applied", href:"/video",
    summary:{en:"AI-native cinematic production, beginning with short drama.",zh:"AI 原生影视制作，从短剧开始。"},
    stage:{en:"Product development",zh:"产品研发"},boundary:{en:"Available generation and export workflows must be checked per release.",zh:"生成与导出功能以实际产品版本为准。"} },
  { id:"construction", name:"OneAI Construction", category:"product", group:"applied", href:"/construction",
    summary:{en:"Domain-specific construction and infrastructure intelligence.",zh:"工程与基础设施领域的专业智能应用。"},
    stage:{en:"Applied product",zh:"行业产品"},boundary:{en:"Industry results and pilot outcomes require sourced proof.",zh:"行业案例和试点结果须有可靠证据。"} },
  { id:"onehack", name:"OneHack", category:"product", group:"applied", href:"/onehack", researchHref:"/research/onehack",
    summary:{en:"Authorised code review, with a separate verifier that signs each result.",zh:"经授权的代码审查，由独立验证器核对并签名。"},
    stage:{en:"R&D / controlled assessment",zh:"研发 / 受控评估"},boundary:{en:"No unauthorized testing or unverified exploit claims.",zh:"不得宣称未经验证的利用能力或无授权测试。"} },
  { id:"ai-recycle", name:"AI Recycle OS", category:"research", group:"frontier", href:"/ai-recycle", researchHref:"/ai-recycle",
    summary:{en:"Takes digital assets apart, recombines useful parts and records their origin.",zh:"拆解数字资产，重组有用的部分，并记录来历。"},
    stage:{en:"In research & development / reference platform",zh:"研发中 / 参考平台"},boundary:{en:"Static cleanup is not autonomous AI repair or a live asset marketplace.",zh:"静态清理不等于自主 AI 修复或上线的资产交易市场。"} },
  { id:"onemind", name:"OneMind", category:"research", group:"frontier", href:"/research/onemind", researchHref:"/research/onemind",
    summary:{en:"Several model families think separately, check the evidence and return one proposal.",zh:"让多个模型家族分工思考、核对证据，并给出一份方案。"},
    stage:{en:"Research / integration foundation",zh:"研究 / 集成基础"},boundary:{en:"Independent cognitive-benefit and live cross-service consent validation are pending.",zh:"独立认知收益和跨服务 Consent 实测仍需验证。"} },
  { id:"onegpu", name:"OneGPU", category:"research", group:"frontier", href:"/research/onegpu", researchHref:"/research/onegpu",
    summary:{en:"An inference engine that checks itself, with compiler and instruction-set research.",zh:"会核对自身结果的推理引擎，以及编译器与指令集研究。"},
    stage:{en:"Independent R&D",zh:"独立研发"},boundary:{en:"Not integrated into TheOne or OneForge. Speed was measured on one Apple GPU; circuit work is simulation only.",zh:"当前未接入 TheOne 或 OneForge。速度只在一台 Apple GPU 上测量，电路工作仅为仿真。"} },
  { id:"oneyi", name:"OneYi", category:"research", group:"frontier", href:"/research/oneyi", researchHref:"/research/oneyi", evidenceHref:"/research/evidence",
    summary:{en:"Searches for better settings when each measurement is expensive.",zh:"在每次测量都很昂贵时，寻找更好的配置。"},
    stage:{en:"Research inside OneGPU",zh:"OneGPU 内的研究项目"},boundary:{en:"No search result has been adopted, and no gain has been shown on other machines.",zh:"尚无搜索结果被采用，也未证明能在其他机器上取得增益。"} },
  { id:"digital-human", name:"OneAI Digital Human", category:"research", group:"frontier", href:"/research/embodied-intelligence", researchHref:"/research/embodied-intelligence", evidenceHref:"/research/evidence",
    summary:{en:"A rendered character that listens, remembers and speaks in real time.",zh:"能够实时倾听、记忆与说话的渲染角色。"},
    stage:{en:"Research / demonstration",zh:"研发 / 演示"},boundary:{en:"It does not see a room, plan a movement or control a machine.",zh:"它看不到房间，不规划动作，也不控制机器。"} },
  { id:"verifier", name:"Independent Verifier", category:"platform", group:"execution", href:"/evidence", evidenceHref:"/evidence",
    summary:{en:"Checks results outside the system that produced them and signs its findings.",zh:"在产生结果的系统之外进行核验，并对结论签名。"},
    stage:{en:"Implemented, pending acceptance",zh:"已实现，待验收"},boundary:{en:"It judges the evidence submitted to it. It is not an outside audit.",zh:"它只核验提交给它的证据，不等于第三方审计。"} }
] as const;

export const researchEntries = ecosystemEntries.filter((entry) => entry.category === "research" || entry.id === "onehack");
export const productEntries = ecosystemEntries.filter((entry) => entry.category === "product");
export const getEcosystemEntry = (id: string): EcosystemEntry | undefined => ecosystemEntries.find((entry) => entry.id === id);

/** Kept empty for compatibility. Sourced connections, each with a status and a basis, are in
 * data/strategy/registry.ts. Visual grouping NEVER implies integration.
 */
export const verifiedIntegrationEdges: readonly { from: string; to: string; evidenceHref: string }[] = [];
