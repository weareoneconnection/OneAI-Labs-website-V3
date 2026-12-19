import type { Locale } from "@/lib/i18n";
import type { ConnectionStatus, Duty, Maturity } from "@/data/strategy/registry";

/**
 * The Ω architecture as readers meet it: portfolio classes, the views of the star map, duties of the
 * systems outside the operating seven, the regeneration loop and the route to physical intelligence.
 * Which system sits in which layer, how mature it is and what it connects to come from registry.ts.
 */
type T = Record<Locale, string>;

/** Portfolio class. Derived from the layer, so a system cannot be filed twice. */
export const portfolioIds = ["flagship", "engine", "service", "industry", "program", "mechanism"] as const;
export type Portfolio = (typeof portfolioIds)[number];
export const portfolio: Record<Portfolio, T> = {
  flagship: { en: "Flagship product", zh: "旗舰产品" },
  engine: { en: "Foundational engine", zh: "基础引擎" },
  service: { en: "Runtime service", zh: "运行服务" },
  industry: { en: "Industry application", zh: "产业应用" },
  program: { en: "Research program", zh: "研究计划" },
  mechanism: { en: "Cross-layer mechanism", zh: "跨层机制" }
};
export const classOfLayer: Record<string, Portfolio> = { os: "flagship", engines: "engine", services: "service", industry: "industry", horizons: "program", trust: "mechanism" };

/** Views of the homepage star map. Positions are percentages of the stage, chosen by hand. */
export const viewIds = ["overview", "engines", "services", "industry"] as const;
export type ViewId = (typeof viewIds)[number];
export type StarView = { id: ViewId; name: T; note: T; nodes: readonly { id: string; x: number; y: number }[] };
export const starViews: readonly StarView[] = [
  { id: "overview", name: { en: "Overview", zh: "总览" }, note: { en: "One operating system above six engines.", zh: "一个操作系统，六个基础引擎。" }, nodes: [
    { id: "theone", x: 50, y: 8 }, { id: "onemind", x: 16, y: 26 }, { id: "onefield", x: 12, y: 54 }, { id: "ai-recycle", x: 27, y: 84 }, { id: "oneforge", x: 73, y: 84 }, { id: "oneyi", x: 88, y: 54 }, { id: "onegpu", x: 84, y: 26 }] },
  { id: "engines", name: { en: "Foundational Engines", zh: "基础引擎" }, note: { en: "How the engines relate to one another.", zh: "六个引擎之间的关系。" }, nodes: [
    { id: "onefield", x: 14, y: 50 }, { id: "onemind", x: 30, y: 13 }, { id: "onegpu", x: 70, y: 13 }, { id: "oneyi", x: 86, y: 50 }, { id: "oneforge", x: 70, y: 87 }, { id: "ai-recycle", x: 30, y: 87 }] },
  { id: "services", name: { en: "Runtime Services", zh: "运行服务" }, note: { en: "Where goals become authorised work.", zh: "目标在这里成为获得授权的工作。" }, nodes: [
    { id: "theone", x: 50, y: 8 }, { id: "oneai-core", x: 16, y: 24 }, { id: "onemission", x: 12, y: 50 }, { id: "oneclaw", x: 16, y: 76 }, { id: "verifier", x: 50, y: 92 }, { id: "onehack", x: 84, y: 76 }, { id: "digital-human", x: 88, y: 50 }, { id: "oneai-bot", x: 84, y: 24 }] },
  { id: "industry", name: { en: "Industry Intelligence", zh: "产业智能" }, note: { en: "Products that run on their own today.", zh: "目前各自独立运行的产品。" }, nodes: [
    { id: "theone", x: 50, y: 8 }, { id: "onevideo", x: 14, y: 40 }, { id: "construction", x: 86, y: 40 }, { id: "oneai-trading", x: 27, y: 83 }, { id: "future-industries", x: 73, y: 83 }] }
];

/** Duty and limit of every system that is not one of the operating seven (those are in registry.ts). */
export const duties: readonly Duty[] = [
  { id: "onemind", duty: { en: "Plans, questions and states what is uncertain, using several model families.", zh: "借助多个模型家族进行规划、质疑，并说明哪些内容并不确定。" }, never: { en: "Never holds authority to act.", zh: "绝不持有执行权限。" } },
  { id: "onegpu", duty: { en: "Runs models and checks the arithmetic against a slower reference. Graphics is a research track.", zh: "运行模型，并把运算与更慢的参考实现核对。图形计算属于研究方向。" }, never: { en: "Never changes its own defaults.", zh: "绝不自行更改默认设置。" } },
  { id: "oneyi", duty: { en: "Decides what to measure next when each measurement is expensive.", zh: "在每次测量都很昂贵时，决定下一步测量什么。" }, never: { en: "Never adopts its own winners.", zh: "绝不采用自己选出的优胜者。" } },
  { id: "ai-recycle", duty: { en: "Takes authorised software, models and knowledge apart, recombines useful parts and records their origin.", zh: "拆解获授权的软件、模型与知识，重组有用的部分，并记录来历。" }, never: { en: "Never reuses anything without the right to do so.", zh: "没有权利的内容，绝不重新使用。" } },
  { id: "oneai-bot", duty: { en: "Brings an assistant into messaging apps.", zh: "把助手带入消息应用。" }, never: { en: "Never pays or acts by default.", zh: "绝不默认付款或执行操作。" } },
  { id: "digital-human", duty: { en: "Gives an assistant a voice and a rendered face.", zh: "让助手拥有声音与渲染的面容。" }, never: { en: "Never poses as a real person.", zh: "绝不冒充真人。" } },
  { id: "onehack", duty: { en: "Reviews authorised code and reproduces what it finds.", zh: "审查获授权的代码，并复现所发现的问题。" }, never: { en: "Never tests without permission.", zh: "未经许可，绝不测试。" } },
  { id: "onevideo", duty: { en: "Takes a script through shots, voices and editing to a finished video.", zh: "让剧本经过镜头、声音与剪辑，成为完成的影片。" }, never: { en: "Never presents generated pictures as filmed ones.", zh: "绝不把生成的画面当作实拍画面。" } },
  { id: "construction", duty: { en: "Brings documents, building models, schedules and site evidence together. Construction Twin is part of it.", zh: "把文档、建筑模型、进度与现场证据汇集起来，其中包含 Construction Twin。" }, never: { en: "Never presents an uncalibrated forecast as fact.", zh: "绝不把未经校准的预测当作事实。" } },
  { id: "oneai-trading", duty: { en: "Supports market research, risk review and trading records.", zh: "支持市场研究、风险复核与交易记录。" }, never: { en: "Never promises returns or trades live by default.", zh: "绝不承诺收益，也不默认进行实盘交易。" } },
  { id: "future-industries", duty: { en: "Healthcare, education, manufacturing, energy, logistics, scientific research and robotics are directions we may enter.", zh: "医疗、教育、制造、能源、物流、科学研究与机器人，是未来可能进入的方向。" }, never: { en: "Nothing has been built for them.", zh: "目前尚未为它们建造任何产品。" } }
];

/** One delivered task with a retained record. Evidence record OAL-ONE-03 holds its limits. */
export const recordedTask: { evidence: string; title: T; steps: readonly { name: T; text: T }[] } = {
  evidence: "OAL-ONE-03",
  title: { en: "Six faults on TheOne's own website", zh: "TheOne 官网的六处问题" },
  steps: [
    { name: { en: "Goal", zh: "目标" }, text: { en: "Fix six named faults", zh: "修复六处已列明的问题" } },
    { name: { en: "Reasoning", zh: "推理" }, text: { en: "Not kept in the record", zh: "记录中没有保留" } },
    { name: { en: "Execution", zh: "执行" }, text: { en: "20 files sent for review", zh: "提交 20 个文件供审阅" } },
    { name: { en: "Verification", zh: "验证" }, text: { en: "Automated checks passed", zh: "自动检查通过" } },
    { name: { en: "Outcome", zh: "交付" }, text: { en: "Merged by a person, 12 November 2026", zh: "2026 年 11 月 12 日由人合并" } }
  ]
};

/** AI Recycle OS prepares, OneForge manufactures. The loop is a design; each step carries its own status. */
export const regenerationRoles: readonly { id: string; text: T }[] = [
  { id: "ai-recycle", text: { en: "Finds what already exists and what may be reused. It returns a candidate with a record of where every part came from.", zh: "寻找已有的资产，并确认哪些可以再次使用。它交出的是候选，以及每个部分的来历。" } },
  { id: "oneforge", text: { en: "Decides whether a candidate becomes a capability. It trains, tests, asks a second person for approval and keeps the way back.", zh: "决定候选能否成为能力。它负责训练、测试、请第二人批准，并保留退路。" } }
];
export const regenerationLoop: readonly { name: T; by: string; text: T; maturity: Maturity }[] = [
  { name: { en: "Understand", zh: "理解" }, by: "ai-recycle", text: { en: "Reads an asset and its licence", zh: "读取资产及其许可" }, maturity: "implemented" },
  { name: { en: "Decompose", zh: "拆解" }, by: "ai-recycle", text: { en: "Extracts small Python functions. Models are studied only as tensors", zh: "提取小型 Python 函数；模型只以张量形式研究" }, maturity: "implemented" },
  { name: { en: "Recompose", zh: "重组" }, by: "ai-recycle", text: { en: "Joins parts on small fixed examples", zh: "在小型固定样例上组合部件" }, maturity: "implemented" },
  { name: { en: "Manufacture", zh: "制造" }, by: "oneforge", text: { en: "Trains adapters. Recycled parts do not reach it yet", zh: "训练适配器，再生部件尚未进入这里" }, maturity: "planned" },
  { name: { en: "Execute", zh: "执行" }, by: "oneclaw", text: { en: "Would run the result as an approved action", zh: "将把结果作为已批准的行动来运行" }, maturity: "planned" },
  { name: { en: "Verify", zh: "验证" }, by: "verifier", text: { en: "Signs isolated runs today, not the whole loop", zh: "目前只为隔离运行签名，尚未覆盖整个循环" }, maturity: "research" },
  { name: { en: "Optimize", zh: "优化" }, by: "oneyi", text: { en: "Would search for better recipes", zh: "将用来寻找更好的配方" }, maturity: "planned" }
];

/** The long route. Order is dependence, not a timetable. */
export const physicalRoute: readonly { name: T; text: T; maturity: Maturity }[] = [
  { name: { en: "Digital intelligence", zh: "数字智能" }, text: { en: "Software that takes a goal and returns checked work", zh: "接受目标，并交回经过检查的工作" }, maturity: "implemented" },
  { name: { en: "Virtual embodied intelligence", zh: "虚拟具身智能" }, text: { en: "A digital human that speaks, listens and remembers", zh: "能说话、倾听与记忆的数字人" }, maturity: "implemented" },
  { name: { en: "AI-native computing systems", zh: "AI 原生计算系统" }, text: { en: "Computers organised around goals. Research questions only", zh: "围绕目标组织的计算机，目前只有研究问题" }, maturity: "long" },
  { name: { en: "Robotics and physical intelligence", zh: "机器人与物理智能" }, text: { en: "No robot, controller or simulator", zh: "没有机器人、控制器或仿真器" }, maturity: "long" },
  { name: { en: "Autonomous physical manufacturing", zh: "自主物理制造" }, text: { en: "No factory or production line", zh: "没有工厂，也没有生产线" }, maturity: "long" },
  { name: { en: "Connected intelligence ecosystems", zh: "连接的智能生态" }, text: { en: "A direction shared with We Are One Connection", zh: "与 We Are One Connection 共同的方向" }, maturity: "vision" }
];
export const computerQuestions: readonly { name: T; text: T }[] = [
  { name: { en: "Memory", zh: "内存" }, text: { en: "Can models, knowledge and graphics share one memory without copying?", zh: "模型、知识与图形能否共用一份内存，而无需复制？" } },
  { name: { en: "Scheduling", zh: "调度" }, text: { en: "Who waits when a conversation and a rendered scene need the same processor?", zh: "对话与渲染画面同时需要处理器时，谁该等待？" } },
  { name: { en: "Energy", zh: "能耗" }, text: { en: "What does one verified result cost in energy?", zh: "得到一个经过验证的结果，需要多少能量？" } },
  { name: { en: "Authority", zh: "权限" }, text: { en: "How does a machine show what it has been allowed to do?", zh: "机器如何表明自己获准做什么？" } }
];
/** Digital Human delivery stack, as found in the project on 18 December 2026. */
export const humanStack: readonly { name: T; text: T; maturity: Maturity }[] = [
  { name: { en: "Conversation service", zh: "对话服务" }, text: { en: "Runs with outside speech and language models", zh: "使用外部语音与语言模型运行" }, maturity: "implemented" },
  { name: { en: "Unreal Engine client", zh: "Unreal Engine 客户端" }, text: { en: "Chat panel and microphone are coded", zh: "对话面板与麦克风已有代码" }, maturity: "implemented" },
  { name: { en: "MetaHuman character", zh: "MetaHuman 角色" }, text: { en: "Launch checks exist. The character package is not in the project", zh: "已有启动检查，角色资源包尚不在项目中" }, maturity: "research" },
  { name: { en: "Pixel Streaming", zh: "Pixel Streaming" }, text: { en: "Private single-viewer setup. Not run with a real renderer or encoder", zh: "供单人私有观看的配置，尚未用真实渲染器或编码器运行" }, maturity: "research" },
  { name: { en: "OneGPU as the language engine", zh: "由 OneGPU 提供语言推理" }, text: { en: "Optional. Tested with a CPU worker and a random model", zh: "可选项，用 CPU 执行者与随机模型测试过" }, maturity: "implemented" },
  { name: { en: "Public GPU deployment", zh: "公开 GPU 部署" }, text: { en: "Not deployed. Cost and load are unknown", zh: "尚未部署，成本与负载未知" }, maturity: "planned" }
];

export type StarLink = { to: string; status: ConnectionStatus };
