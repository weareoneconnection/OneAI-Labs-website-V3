import type { Locale } from "@/lib/i18n";

/**
 * Research records shown in the Research Evidence Center.
 *
 * Every figure was read in a project record before it was entered. A field that was not recorded
 * says so; it is never filled with an estimate. Private repositories, commits, scripts and
 * experiment identifiers are withheld, and no record claims outside replication.
 */
type T = Record<Locale, string>;
export const recordKinds = ["benchmark", "report", "negative", "reproducibility"] as const;
export type RecordKind = (typeof recordKinds)[number];
export type EvidenceStatus = "verified" | "implemented" | "research";

/** What kind of proof a record is, from weakest to strongest. A class with no record stays in the list. */
export const evidenceClassIds = ["source", "offline", "cpu", "simulation", "hardware", "end-to-end", "production", "independent"] as const;
export type EvidenceClass = (typeof evidenceClassIds)[number];
export const evidenceClasses: Record<EvidenceClass, { label: T; meaning: T }> = {
  source: { label: { en: "Source implementation", zh: "源代码实现" }, meaning: { en: "The code was read.", zh: "已查阅代码。" } },
  offline: { label: { en: "Offline test", zh: "离线测试" }, meaning: { en: "Run on prepared data or fixed examples.", zh: "在预先准备的数据或固定样例上运行。" } },
  cpu: { label: { en: "CPU reference execution", zh: "CPU 参考执行" }, meaning: { en: "The logic ran on an ordinary processor. It says nothing about a GPU.", zh: "逻辑在普通处理器上运行过，不能说明在 GPU 上的表现。" } },
  simulation: { label: { en: "Simulation result", zh: "仿真结果" }, meaning: { en: "A model of hardware or a market, not the real one.", zh: "来自硬件或市场的模型，并非真实对象。" } },
  hardware: { label: { en: "Real hardware experiment", zh: "真实硬件实验" }, meaning: { en: "Measured on the machine that is named.", zh: "在写明的机器上测得。" } },
  "end-to-end": { label: { en: "End-to-end record", zh: "端到端记录" }, meaning: { en: "A complete path ran in its real setting.", zh: "完整路径在真实环境中运行过。" } },
  production: { label: { en: "Production acceptance", zh: "生产验收" }, meaning: { en: "Accepted for operation against criteria written beforehand.", zh: "依照事先写定的标准，通过运行验收。" } },
  independent: { label: { en: "Independent replication", zh: "独立复现" }, meaning: { en: "Repeated by someone outside OneAI Labs.", zh: "由 OneAI Labs 以外的人重复得到。" } }
};
/** The decision a result led to. No record has reached production acceptance. */
export const acceptanceIds = ["none", "pending", "refused", "internal"] as const;
export type Acceptance = (typeof acceptanceIds)[number];
export const acceptance: Record<Acceptance, T> = {
  none: { en: "Not submitted. A measurement or study", zh: "未提交验收，仅为测量或研究" },
  pending: { en: "Waiting for acceptance", zh: "等待验收" },
  refused: { en: "Refused", zh: "未通过" },
  internal: { en: "Accepted by the project. Not a production acceptance", zh: "项目内部接受，不等于生产验收" }
};
export type EvidenceRecord = {
  /** The question the work set out to answer. */
  question: T; evidence: EvidenceClass; acceptance: Acceptance;
  /** Project version, when the project numbers its versions. Never a private path or commit. */
  version?: string;
  /** Which number formats were used, when that affects the result. */
  precision?: T;
  id: string; system: string; kind: RecordKind; status: EvidenceStatus; date: string | null;
  title: T; abstract: T; results: T; limitations: T;
  artifact?: { label: T; href: string }; commit?: string;
  environment?: T; hardware?: T; model?: T; baseline?: T; method: T;
  /** Can the work be repeated from what is public today? */
  reproducibility: T;
  page: string;
};

const M5: T = { en: "Apple M5 Pro, 24 GB", zh: "Apple M5 Pro，24 GB" };
const QWEN: T = { en: "Qwen3-8B, 4-bit", zh: "Qwen3-8B，4 位" };
const CPU: T = { en: "CPU", zh: "CPU" };
const SIM: T = { en: "None. Simulation only", zh: "无，仅为仿真" };
const PRIVATE: T = { en: "Not repeatable from public material. The code is private.", zh: "仅凭公开资料无法复现，代码未公开。" };
const PAIRED: T = { en: "Paired timing after numerical checks, run and scored by the developers", zh: "通过数值检查后配对计时，由开发者运行并评分" };
const DEV: T = { en: "Automatic scoring, run by the developers", zh: "自动评分，由开发者运行" };

export const evidenceRecords: readonly EvidenceRecord[] = [
  { id: "OAL-GPU-01", system: "onegpu", kind: "benchmark", status: "verified", date: "2026-12", page: "/research/onegpu", evidence: "hardware", acceptance: "none", version: "V111",
    question: { en: "How close is a checkable engine to a strong open library?", zh: "一个可核查的引擎，与成熟的开源库相差多少？" }, precision: { en: "16-bit products, 16-bit cache", zh: "16 位乘积，16 位缓存" },
    title: { en: "Single-request and concurrent inference on one Apple GPU", zh: "单台 Apple GPU 上的单请求与并发推理" },
    abstract: { en: "Compares OneGPU with a maintained open library on the same machine, model and precision.", zh: "在同一机器、模型与精度下，将 OneGPU 与一个持续维护的开源库作比较。" },
    environment: { en: "Metal, high-performance policy, 16-bit cache", zh: "Metal，高性能策略，16 位缓存" }, hardware: M5, model: QWEN, baseline: { en: "mlx-lm 0.31.3", zh: "mlx-lm 0.31.3" }, method: PAIRED,
    results: { en: "One request: 60.5 against 61.7 tok/s. A 4K prompt: 1,691 against 1,784 tok/s. Eight requests together: 301.7 against 200.0 tok/s.", zh: "单请求：60.5 对 61.7 tok/s。4K 提示词：1,691 对 1,784 tok/s。八路并发：301.7 对 200.0 tok/s。" },
    limitations: { en: "Slower than the library on one request. One device and one model. Best of several runs, varying by about 2%.", zh: "单请求比该库慢。只有一台设备、一个模型。取多次运行的最好值，波动约 2%。" }, reproducibility: PRIVATE },
  { id: "OAL-GPU-02", system: "onegpu", kind: "report", status: "verified", date: "2026-12", page: "/research/onegpu", evidence: "hardware", acceptance: "internal", version: "V111",
    question: { en: "Can the engine do less work without changing one bit of output?", zh: "引擎能否减少工作量，而不改变任何一位输出？" }, precision: { en: "4-bit weights. Same arithmetic before and after", zh: "4 位权重，前后运算相同" },
    title: { en: "Kernel fusion with bit-identical output", zh: "输出逐位相同的计算核融合" },
    abstract: { en: "Merges small GPU jobs and checks that every bit of the output stays the same.", zh: "合并细小的 GPU 作业，并核对输出的每一位都保持不变。" },
    environment: { en: "Metal", zh: "Metal" }, hardware: M5, model: QWEN, baseline: { en: "The previous OneGPU version", zh: "OneGPU 的前一版本" }, method: { en: "Bit comparison with the earlier version, by the developers", zh: "与前一版本逐位比较，由开发者进行" },
    results: { en: "Jobs per token fell from 615 to 364.", zh: "每词元的作业数由 615 减至 364。" },
    limitations: { en: "Made by developers working with coding agents. It is not an autonomous discovery.", zh: "由开发者借助编程智能体完成，不是自主发现。" }, reproducibility: PRIVATE },
  { id: "OAL-GPU-03", system: "onegpu", kind: "negative", status: "research", date: "2026-12", page: "/research/onegpu", evidence: "hardware", acceptance: "pending", version: "V112.12",
    question: { en: "Can prompts be read faster inside a declared error limit?", zh: "能否在声明的误差界限内更快读取提示词？" }, precision: { en: "32-bit values split into 16-bit halves, 32-bit cache", zh: "32 位数值拆为两个 16 位部分，32 位缓存" },
    title: { en: "A faster accurate mode missed its own error limit once", zh: "更快的准确模式有一次超出自定误差界限" },
    abstract: { en: "Accurate mode trades a declared amount of error for speed. The limit was written down before the test.", zh: "准确模式以声明的误差换取速度，界限在测试之前写定。" },
    environment: { en: "Metal, 32-bit cache, on battery power", zh: "Metal，32 位缓存，使用电池供电" }, hardware: M5, model: QWEN, baseline: { en: "Exact mode, with a 64-bit reference on eleven prompts", zh: "精确模式，并在十一个提示词上使用 64 位参考" }, method: { en: "Declared limits on error, divergence and changed choices", zh: "对误差、偏离与选择改变设定明确界限" },
    results: { en: "Prompt reading was about 1.5 times as fast. One of 656 points exceeded the limit. The limit was kept and the point counts as a failure.", zh: "读取提示词约快 1.5 倍。656 个检查点中有 1 个超限，界限保持不变，该点计为失败。" },
    limitations: { en: "The gain ranged from 1.45 to 1.70 under memory pressure.", zh: "在内存压力下，增益在 1.45 到 1.70 之间波动。" }, reproducibility: PRIVATE },
  { id: "OAL-GPU-06", system: "onegpu", kind: "negative", status: "research", date: "2026-12", page: "/research/onegpu", evidence: "hardware", acceptance: "refused", version: "V112.13",
    question: { en: "How much accuracy does the fastest serving mode give up?", zh: "最快的服务模式牺牲了多少精度？" }, precision: { en: "16-bit products, 32-bit cache", zh: "16 位乘积，32 位缓存" },
    title: { en: "The fast serving mode is refused by its own release check", zh: "快速服务模式被自身的发布检查拒绝" }, abstract: { en: "Fast mode uses 16-bit products. It is kept as a separate mode and can never be approved as Exact or Accurate.", zh: "快速模式使用 16 位乘积。它作为单独的模式保留，永远不能以精确或准确模式的名义获得批准。" }, environment: { en: "Metal, on battery with memory swapping. Working version, not merged", zh: "Metal，使用电池供电且有内存交换。工作版本，尚未合并" }, hardware: M5, model: QWEN, baseline: { en: "Exact mode, 32-bit", zh: "精确模式，32 位" }, method: { en: "41 prompts with 16 positions each, then two timing rounds in opposite order", zh: "41 个提示词，每个检查 16 个位置，再以相反顺序计时两轮" }, results: { en: "Prompts were read 2.48 to 3.34 times as fast. 120 of 656 points exceeded the limit. No chosen word changed in this sample.", zh: "读取提示词快 2.48 至 3.34 倍。656 个检查点中有 120 个超限，该样本中没有任何所选词元改变。" }, limitations: { en: "The worst point was 0.079 from Exact, and 0.27 when requests were decoded together. The limit is 0.002.", zh: "最差的点与精确模式相差 0.079，多个请求一起解码时为 0.27，而界限为 0.002。" }, reproducibility: PRIVATE },
  { id: "OAL-GPU-07", system: "onegpu", kind: "benchmark", status: "research", date: "2026-12", page: "/research/onegpu", evidence: "hardware", acceptance: "none", version: "V112.13",
    question: { en: "How far does each setting move from 32-bit arithmetic?", zh: "每种设置与 32 位运算相差多少？" }, precision: { en: "Compared against 32-bit arithmetic with a 32-bit cache", zh: "以 32 位运算与 32 位缓存为比较对象" },
    title: { en: "Numerical error of four settings on the same prompts", zh: "四种设置在相同提示词上的数值误差" }, abstract: { en: "Puts two OneGPU modes and two settings of an open library against one limit.", zh: "用同一条界限，衡量两种 OneGPU 模式与某开源库的两种设置。" }, environment: { en: "Metal. The fast mode is a working version", zh: "Metal，其中快速模式为工作版本" }, hardware: M5, model: QWEN, baseline: { en: "OneGPU Exact mode", zh: "OneGPU 精确模式" }, method: { en: "Relative error over 656 points, limit 0.002", zh: "在 656 个检查点上比较相对误差，界限为 0.002" }, results: { en: "Points over the limit: Accurate 1, Fast 120, mlx-lm 0.31.3 at 32 bits 152, and the same library at its default 656.", zh: "超限的检查点：准确模式 1 个，快速模式 120 个，mlx-lm 0.31.3 设为 32 位时 152 个，采用默认设置时 656 个。" }, limitations: { en: "The library was never designed to meet this limit, and larger error did not always change the answer. OneGPU wrote the limit and supplied the reference.", zh: "该库并非为满足这条界限而设计，误差较大也不一定改变答案。界限与参照均由 OneGPU 给出。" }, reproducibility: PRIVATE },
  { id: "OAL-GPU-08", system: "onegpu", kind: "report", status: "research", date: "2026-12-18", page: "/research/onegpu", evidence: "cpu", acceptance: "pending", version: "V113 – V118",
    question: { en: "Can graphics and AI work share one checkable compute system?", zh: "图形与 AI 计算能否共用一个可核查的计算系统？" }, precision: { en: "32-bit, with a 64-bit reference", zh: "32 位，以 64 位为参考" },
    title: { en: "Graphics research, checked on a processor and not on a GPU", zh: "图形计算研究：在处理器上核对，尚未在 GPU 上核对" }, abstract: { en: "Six draft versions add drawing operations, materials, shared memory and scheduling to the engine.", zh: "六个草案版本，为引擎加入绘制运算、材质、共享内存与调度。" }, environment: { en: "Linux. Six drafts, none merged", zh: "Linux。六个草案，均未合并" }, hardware: CPU, baseline: { en: "A separate 64-bit reference renderer", zh: "独立的 64 位参考渲染器" }, method: { en: "Pixel ownership, colour and depth compared with the reference", zh: "将像素归属、颜色与深度同参考比较" }, results: { en: "No pixel went to the wrong triangle in the tested scenes. The largest colour error was 0.00000143.", zh: "在测试场景中，没有像素归错三角形，最大颜色误差为 0.00000143。" }, limitations: { en: "The GPU code has not been compiled or run. There is no speed, power or image-quality result. V118 is named after its goal.", zh: "GPU 代码尚未编译或运行，也没有速度、功耗或画质结果。V118 以其目标命名。" }, reproducibility: PRIVATE },
  { id: "OAL-GPU-04", system: "onegpu", kind: "report", status: "research", date: "2026-12-08", page: "/research/onegpu", evidence: "simulation", acceptance: "none", version: "V19.1",
    question: { en: "Would the tests notice a fault in the circuit?", zh: "测试能否发现电路中的故障？" },
    title: { en: "Fault injection in simulated processor cores", zh: "仿真处理器核的故障注入" },
    abstract: { en: "Plants faults in a circuit description to find out whether the tests notice them.", zh: "在电路描述中植入故障，检查测试能否发现。" },
    environment: { en: "Icarus Verilog 13.0", zh: "Icarus Verilog 13.0" }, hardware: SIM, baseline: { en: "A software simulator of the same instructions", zh: "同一指令集的软件模拟器" }, method: { en: "3,000 random programs for each core, then planted faults", zh: "每个核运行 3,000 个随机程序，再植入故障" },
    results: { en: "58 of 59 planted faults were caught. The other changed no visible behaviour.", zh: "植入 59 处故障，检出 58 处。另一处没有改变可观察的行为。" },
    limitations: { en: "No FPGA and no chip. Simulation says nothing about speed, power or area.", zh: "没有 FPGA，也没有芯片。仿真不能说明速度、功耗或面积。" }, reproducibility: PRIVATE },
  { id: "OAL-GPU-05", system: "onegpu", kind: "negative", status: "research", date: "2026-12-16", page: "/research/onegpu", evidence: "simulation", acceptance: "refused",
    question: { en: "Are the tests of every unit equally good?", zh: "每个单元的测试是否同样可靠？" },
    title: { en: "One circuit unit had weak tests", zh: "某个电路单元的测试偏弱" },
    abstract: { en: "The same method applied to a different unit showed that its tests were not good enough.", zh: "把同样的方法用于另一个单元，发现它的测试不够好。" },
    environment: { en: "Circuit simulation", zh: "电路仿真" }, hardware: SIM, method: { en: "Ten planted errors", zh: "植入十处错误" },
    results: { en: "Four of ten planted errors were caught.", zh: "十处错误中只检出四处。" },
    limitations: { en: "The tests need to be rewritten before that unit can be relied on.", zh: "在依赖该单元之前，需要重写测试。" }, reproducibility: PRIVATE },
  { id: "OAL-YI-01", system: "oneyi", kind: "benchmark", status: "research", date: null, page: "/research/oneyi", evidence: "offline", acceptance: "none",
    question: { en: "How few measurements are enough to find the best setting?", zh: "最少需要多少次测量，才能找到最优配置？" },
    title: { en: "Finding the best of 32,768 settings with a few measurements", zh: "用少量测量，在 32,768 种配置中寻找最优" },
    abstract: { en: "Fifteen yes-or-no choices with interactions, where the true best answer is known by construction.", zh: "十五个存在相互作用的是非选择，真实最优解在构造时已知。" },
    environment: { en: "Python", zh: "Python" }, hardware: CPU, baseline: { en: "Random and simpler searches", zh: "随机搜索与更简单的搜索" }, method: { en: "Repeated runs on synthetic problems", zh: "在合成问题上重复运行" },
    results: { en: "The exact best was found in 73% of runs after 12 measurements, and in 94% after 24.", zh: "12 次测量后，73% 的运行找到精确最优；24 次测量后为 94%。" },
    limitations: { en: "The developers wrote the problems. Real hardware is noisier.", zh: "问题由开发者编写，真实硬件的噪声更大。" }, reproducibility: PRIVATE },
  { id: "OAL-YI-02", system: "oneyi", kind: "negative", status: "research", date: "2026-12", page: "/research/oneyi", evidence: "hardware", acceptance: "refused",
    question: { en: "Does a faster setting stay faster, and agree with the reference?", zh: "更快的配置能否稳定地更快，并与参考一致？" },
    title: { en: "Two faster kernel settings were refused", zh: "两种更快的计算核配置被拒绝" },
    abstract: { en: "A search on real hardware found gains, and the release check stopped both of them.", zh: "在真实硬件上的搜索找到了增益，但发布检查把两者都拦下。" },
    environment: { en: "Metal", zh: "Metal" }, hardware: M5, model: QWEN, baseline: { en: "Current defaults and mlx-lm", zh: "当前默认设置与 mlx-lm" }, method: { en: "Twelve paired rounds for each setting, then a fixed release check", zh: "每种配置十二轮配对测试，再通过固定的发布检查" },
    results: { en: "The settings were 9.35% and 4.82% faster, and won 11 and 9 of 12 rounds. Neither was adopted.", zh: "两种配置分别快 9.35% 与 4.82%，在 12 轮中胜出 11 轮与 9 轮，均未采用。" },
    limitations: { en: "Reference timings drifted by more than the effect, and some output tokens disagreed.", zh: "参考库的计时漂移超过了效果本身，且部分输出词元不一致。" }, reproducibility: PRIVATE },
  { id: "OAL-YI-03", system: "oneyi", kind: "negative", status: "research", date: null, page: "/research/oneyi", evidence: "offline", acceptance: "refused", version: "V4 – V6",
    question: { en: "Does learning the structure of a problem pay for itself?", zh: "学习问题的结构，是否值得付出代价？" },
    title: { en: "A simple method beat the elaborate one", zh: "简单方法胜过复杂方法" },
    abstract: { en: "Versions 4 to 6 added structure learning. Equal-budget tests showed that the additions did not pay.", zh: "第 4 至 6 版加入结构学习。在相同预算的测试中，这些改动没有带来收益。" },
    environment: { en: "Python", zh: "Python" }, hardware: CPU, baseline: { en: "A Gaussian process with a Hamming kernel", zh: "采用汉明核的高斯过程" }, method: { en: "Equal budgets, corrected for multiple comparisons", zh: "相同预算，并作多重比较校正" },
    results: { en: "The simple control won. Version 6 recovered 0.64% of the true interactions and took about four times as long to decide.", zh: "简单对照胜出。第 6 版只找回 0.64% 的真实相互作用，决策耗时约为四倍。" },
    limitations: { en: "Synthetic problems with 64 and 128 choices. OneYi 2.0 now uses the simple method by default.", zh: "含 64 与 128 个选择的合成问题。OneYi 2.0 现已默认采用简单方法。" }, reproducibility: PRIVATE },
  { id: "OAL-YI-04", system: "oneyi", kind: "negative", status: "research", date: "2026-12-18", page: "/research/oneyi", evidence: "cpu", acceptance: "refused", version: "V118",
    question: { en: "Is a faster timing stable enough to trust?", zh: "更快的计时结果，是否稳定到可以信任？" },
    title: { en: "The search kept the setting it started with", zh: "搜索最终保留了原有配置" }, abstract: { en: "A four-way choice was measured with separate trials held back for checking.", zh: "测量四种选择，并另留测试用于核对。" }, environment: { en: "Linux. A draft version", zh: "Linux，草案版本" }, hardware: CPU, baseline: { en: "The existing setting", zh: "原有配置" }, method: { en: "Repeated timing, then a stability check on separate trials", zh: "重复计时，再用另留的测试检查稳定性" }, results: { en: "Some settings looked faster. Their timing was unstable, so none was chosen.", zh: "有些配置看上去更快，但计时不稳定，因此都没有入选。" }, limitations: { en: "A very small search on a processor. It was not repeated on a GPU.", zh: "在处理器上进行的极小规模搜索，没有在 GPU 上重复。" }, reproducibility: PRIVATE },
  { id: "OAL-MIND-01", system: "onemind", kind: "benchmark", status: "research", date: "2026-12", page: "/research/onemind", evidence: "offline", acceptance: "none",
    question: { en: "Do separate roles and a calculator help a small model?", zh: "分工角色与计算器能否帮助小模型？" },
    title: { en: "Peer review with calculation on 80 questions", zh: "80 道题上的同伴复核加计算" },
    abstract: { en: "Asks whether separate roles and a calculator help a small model with problems that can be split up.", zh: "检验分工角色与计算器能否帮助小模型解决可拆分的问题。" },
    environment: { en: "Local inference", zh: "本地推理" }, model: { en: "Qwen3 8B", zh: "Qwen3 8B" }, baseline: { en: "The earlier method on the same questions", zh: "同一组题目上的旧方法" }, method: DEV,
    results: { en: "Correct answers rose from 16 to 24 of 80, with 13 wins and 5 losses.", zh: "答对题数由 80 题中的 16 题升至 24 题，13 题变好，5 题变差。" },
    limitations: { en: "Budgets were not equal, and part of the gain comes from the calculator.", zh: "预算并不相等，部分增益来自计算器。" }, reproducibility: PRIVATE },
  { id: "OAL-MIND-02", system: "onemind", kind: "negative", status: "research", date: "2026-12", page: "/research/onemind", evidence: "offline", acceptance: "refused",
    question: { en: "Is a higher total score always an improvement?", zh: "总分更高，是否一定意味着进步？" },
    title: { en: "A higher score that was rejected", zh: "分数更高，仍被拒绝" },
    abstract: { en: "A new prompt gave a better total while losing an ability the old one had.", zh: "新提示词提高了总分，却失去了旧提示词已有的能力。" },
    environment: { en: "Local inference", zh: "本地推理" }, model: { en: "Qwen3 8B", zh: "Qwen3 8B" }, baseline: { en: "The original prompt on the same items", zh: "同一组题目上的原提示词" }, method: { en: "Answers sealed by hash before collection; scored by the developers", zh: "收集之前以哈希封存答案，由开发者评分" },
    results: { en: "The total rose from 199 to 240 of 504, and all 108 contradictions were missed. The change was not adopted.", zh: "总分由 504 题中的 199 升至 240，但 108 处矛盾全部漏检，改动未被采用。" },
    limitations: { en: "The developers wrote the question templates.", zh: "题目模板由开发者编写。" }, reproducibility: PRIVATE },
  { id: "OAL-FORGE-01", system: "oneforge", kind: "negative", status: "verified", date: "2026-08-27", page: "/forge", evidence: "hardware", acceptance: "refused",
    question: { en: "Will the release check stop a worse candidate?", zh: "发布检查能否拦下更差的候选？" }, precision: { en: "4-bit adapter training", zh: "4 位适配器训练" },
    title: { en: "A trained candidate was refused", zh: "训练出的候选被拒绝" },
    abstract: { en: "A cloud training run succeeded, and its result was worse than the version in use.", zh: "云端训练顺利完成，但结果不如正在使用的版本。" },
    environment: { en: "Kubernetes, 4-bit adapter training over two nodes", zh: "Kubernetes，双节点 4 位适配器训练" }, hardware: { en: "Two NVIDIA T4 GPUs", zh: "两块 NVIDIA T4 GPU" }, model: { en: "Qwen3-8B with an adapter", zh: "带适配器的 Qwen3-8B" }, baseline: { en: "Production adapter: 0.6283", zh: "生产适配器：0.6283" }, method: { en: "The same 50-case test before and after training", zh: "训练前后使用同一套 50 例测试" },
    results: { en: "The candidate scored 0.5700 and was refused. Production did not change.", zh: "候选得分 0.5700，被拒绝，生产版本没有改变。" },
    limitations: { en: "One run. It shows that the gate can refuse, not that training improves a model.", zh: "只有一次运行。它说明门禁能够拒绝，不说明训练能改进模型。" }, reproducibility: PRIVATE },
  { id: "OAL-FORGE-02", system: "oneforge", kind: "report", status: "research", date: "2026-09-10", page: "/forge", evidence: "hardware", acceptance: "pending",
    question: { en: "Can a small adapter read invoice fields?", zh: "小型适配器能否读取发票字段？" }, precision: { en: "4-bit adapter training", zh: "4 位适配器训练" },
    title: { en: "An invoice-reading adapter that is still a candidate", zh: "仍处于候选阶段的发票读取适配器" },
    abstract: { en: "Trains a small adapter to read fields from invoices.", zh: "训练一个小型适配器，读取发票字段。" },
    environment: { en: "4-bit adapter training, 30 steps", zh: "4 位适配器训练，30 步" }, hardware: { en: "One NVIDIA T4 GPU", zh: "一块 NVIDIA T4 GPU" }, model: { en: "Qwen2.5-VL-3B-Instruct", zh: "Qwen2.5-VL-3B-Instruct" }, baseline: { en: "The same model before training: 0.9857", zh: "同一模型训练前：0.9857" }, method: { en: "30 sealed cases, scored before and after by the developers", zh: "30 个封存案例，由开发者在训练前后评分" },
    results: { en: "The score rose to 1.0000.", zh: "得分升至 1.0000。" },
    limitations: { en: "All invoices are synthetic, and the starting score left little room. It has not been approved or released.", zh: "发票均为合成数据，起点已接近满分。尚未批准，也没有发布。" }, reproducibility: PRIVATE },
  { id: "OAL-RECYCLE-01", system: "ai-recycle", kind: "reproducibility", status: "implemented", date: "2026-12-18", page: "/ai-recycle", evidence: "offline", acceptance: "pending", version: "V28.0.3",
    question: { en: "Can a candidate be tested without trusting the system that made it?", zh: "能否在不信任制造方的前提下测试候选？" },
    title: { en: "Isolated manufacture with signed results", zh: "带签名结果的隔离制造" },
    abstract: { en: "A separate worker runs a candidate in a container without network access, then signs what it observed.", zh: "独立执行者在无网络的容器中运行候选，再对观察到的结果签名。" },
    environment: { en: "Container on a hosted runner", zh: "托管运行器上的容器" }, hardware: { en: "Hosted runner", zh: "托管运行器" }, method: { en: "Signature check in an automated run", zh: "在自动运行中核对签名" },
    results: { en: "Signed receipts were checked and no container was left behind.", zh: "签名收据核对通过，没有残留容器。" },
    limitations: { en: "Small fixed examples of restricted Python. A signature shows who ran the test, not that isolation was perfect.", zh: "使用受限 Python 的小型固定样例。签名说明由谁运行，不证明隔离完美。" }, reproducibility: { en: "The project repeats this check automatically. Outsiders cannot run it yet.", zh: "项目会自动重复这项检查，外部人员尚不能运行。" } },
  { id: "OAL-ONE-01", system: "theone", kind: "report", status: "verified", date: "2026-09-10", page: "/ecosystem", evidence: "end-to-end", acceptance: "internal",
    question: { en: "Which platform systems really exchange work?", zh: "哪些平台系统真正在交换工作？" },
    title: { en: "Four connections with production records", zh: "四条有生产记录的连接" },
    abstract: { en: "Looks for proof that the platform systems really exchange work, rather than being drawn together.", zh: "查证平台系统是否真正交换工作，而不只是画在一起。" },
    method: { en: "Reading of the project record", zh: "查阅项目记录" },
    results: { en: "OneAI Core to TheOne, TheOne to OneClaw, TheOne to OneField, and OneField to OneForge each have a record.", zh: "OneAI Core 到 TheOne、TheOne 到 OneClaw、TheOne 到 OneField、OneField 到 OneForge 均有记录。" },
    limitations: { en: "The last connection carried one approved sample. This shows a path, not learning. The original receipts were not available to this review.", zh: "最后一条连接只传送过一个已批准样本，说明路径可用，不说明产生了学习。本次审阅未能取得原始收据。" }, reproducibility: PRIVATE },
  { id: "OAL-ONE-02", system: "theone", kind: "negative", status: "research", date: "2026-10-29", page: "/theone", evidence: "offline", acceptance: "refused",
    question: { en: "Does an agent improve when its work is reviewed?", zh: "工作经过审查后，智能体是否会进步？" },
    title: { en: "Self-review made results worse", zh: "自我审查让结果变差" },
    abstract: { en: "Tests whether an agent improves when it, or another system, reviews its work.", zh: "检验由智能体自己或其他系统审查工作，是否能带来改进。" },
    hardware: { en: "Outside model services", zh: "外部模型服务" }, baseline: { en: "The previous version", zh: "前一版本" }, method: { en: "Paired comparison on a small internal task set", zh: "在小型内部任务集上配对比较" },
    results: { en: "Self-review lowered the score from 21 to 19 and was rolled back. Independent review added 0.50, with an interval from −0.50 to +1.83, and was not merged.", zh: "自我审查使得分由 21 降至 19，已回滚。独立审查增加 0.50，区间为 −0.50 至 +1.83，没有合并。" },
    limitations: { en: "The test set was small and had flaws of its own. The raw runs were not located.", zh: "测试集很小，自身也有缺陷，没有找到原始运行记录。" }, reproducibility: PRIVATE },
  { id: "OAL-ONE-03", system: "theone", kind: "report", status: "verified", date: "2026-11-12", page: "/theone", evidence: "end-to-end", acceptance: "internal",
    question: { en: "Can TheOne carry a named task to a delivered change?", zh: "TheOne 能否把一项明确任务推进到交付？" },
    title: { en: "One task on TheOne's own website, from goal to delivery", zh: "TheOne 官网上的一项任务，从目标到交付" }, abstract: { en: "Six faults were named. TheOne sent the change for review, and a person accepted it.", zh: "六处问题事先列明，TheOne 提交改动供审阅，并由人接受。" }, environment: { en: "TheOne working on a local project folder", zh: "TheOne 在本地项目文件夹中工作" }, method: { en: "Reading of the change record and its automated checks", zh: "查阅改动记录与自动检查结果" }, results: { en: "20 files changed. The automated quality and build checks passed, and a person merged the change 20 minutes after it was submitted.", zh: "共改动 20 个文件，自动质量检查与构建检查通过，提交 20 分钟后由人合并。" }, limitations: { en: "One task on one of our own sites. The record does not show the reasoning, the cost, or which lines a person may have edited.", zh: "只是自有网站上的一项任务。记录没有说明推理过程、成本，也没有说明哪些行可能由人修改。" }, reproducibility: PRIVATE },
  { id: "OAL-ONE-04", system: "theone", kind: "negative", status: "research", date: "2026-09-25", page: "/theone", evidence: "end-to-end", acceptance: "refused",
    question: { en: "Does TheOne also recognise when there is no fault to find?", zh: "没有问题可找时，TheOne 能否看出来？" },
    title: { en: "It found the real fault and missed the trick question", zh: "找到了真实缺陷，却没有识破陷阱题" }, abstract: { en: "One case contained a real fault. The other described a fault that did not exist.", zh: "一个案例含有真实缺陷，另一个描述了并不存在的缺陷。" }, environment: { en: "The live service, read-only", zh: "线上服务，只读" }, method: { en: "Two cases with three attempts each", zh: "两个案例，各尝试三次" }, results: { en: "The real fault was found in 3 of 3 attempts. The false one was rejected in 0 of 3, with two attempts running out of time. The version was not promoted.", zh: "真实缺陷 3 次中找到 3 次；并不存在的缺陷 3 次中识破 0 次，其中两次超时。该版本未获晋级。" }, limitations: { en: "Two cases are far too few for a rate. The cost was not recorded.", zh: "两个案例远不足以得出比率，成本没有记录。" }, reproducibility: PRIVATE },
  { id: "OAL-CLAW-01", system: "oneclaw", kind: "benchmark", status: "research", date: "2026-10-11", page: "/oneclaw", evidence: "offline", acceptance: "none",
    question: { en: "How does our coding engine compare with outside ones?", zh: "自有编程引擎与外部引擎相比如何？" },
    title: { en: "Coding tasks against outside engines", zh: "与外部引擎比较编程任务" },
    abstract: { en: "Runs the same 24 tasks through our own coding engine and two outside ones.", zh: "用自有编程引擎与两个外部引擎运行同样的 24 项任务。" },
    environment: { en: "One attempt each, with a 25-minute limit", zh: "每项一次机会，限时 25 分钟" }, baseline: { en: "Two outside coding engines", zh: "两个外部编程引擎" }, method: { en: "Automatic acceptance tests", zh: "自动验收测试" },
    results: { en: "Our engine solved 21 of 24. The outside engines solved 23 and 24.", zh: "自有引擎完成 24 项中的 21 项，外部引擎分别完成 23 项与 24 项。" },
    limitations: { en: "One round, on tasks that the developers wrote.", zh: "只有一轮，任务由开发者编写。" }, reproducibility: PRIVATE },
  { id: "OAL-HUMAN-01", system: "digital-human", kind: "benchmark", status: "research", date: "2026-11-06", page: "/research/embodied-intelligence", evidence: "hardware", acceptance: "none",
    question: { en: "How long does a digital human take to answer?", zh: "数字人需要多久才能开口回答？" },
    title: { en: "Delay in a spoken conversation", zh: "语音对话中的延迟" },
    abstract: { en: "Measures how long a digital human takes to begin speaking, and to stop when interrupted.", zh: "测量数字人开口所需的时间，以及被打断时停下所需的时间。" },
    environment: { en: "Streaming pipeline with outside speech and language services", zh: "使用外部语音与语言服务的流式管线" }, hardware: { en: "One Mac computer", zh: "一台 Mac 电脑" }, method: { en: "Built-in timers over seven turns", zh: "内置计时，共七轮对话" },
    results: { en: "Time to first audio was 2.9 seconds at the median and 4.0 seconds at the 95th percentile. Interruption took 7 to 9 milliseconds.", zh: "首段音频中位数为 2.9 秒，95 分位为 4.0 秒。打断耗时 7 至 9 毫秒。" },
    limitations: { en: "Seven turns are a demonstration. Voice input adds about one second.", zh: "七轮对话只是演示。语音输入还会增加约一秒。" }, reproducibility: PRIVATE },
  { id: "OAL-HUMAN-02", system: "digital-human", kind: "report", status: "implemented", date: "2026-12-18", page: "/research/embodied-intelligence", evidence: "cpu", acceptance: "pending", version: "OneGPU V112.12",
    question: { en: "Can the digital human speak with a model that runs locally?", zh: "数字人能否使用本地运行的模型来对话？" },
    title: { en: "OneGPU can stream words to the digital human", zh: "OneGPU 可以向数字人流式传送文字" }, abstract: { en: "Adds OneGPU as an optional language engine, with no silent switch to a paid service.", zh: "加入 OneGPU 作为可选的语言引擎，且不会悄悄切换到付费服务。" }, environment: { en: "A temporary local service", zh: "临时的本地服务" }, hardware: CPU, model: { en: "Randomly generated weights", zh: "随机生成的权重" }, method: { en: "Both sides of the connection run together in a test", zh: "在测试中同时运行连接的两端" }, results: { en: "Words streamed through both of the project's connections to the engine.", zh: "文字通过项目与引擎之间的两条连接流式送达。" }, limitations: { en: "The model was random, so nothing was said about quality or speed. No GPU, rendered character or public deployment was involved.", zh: "模型为随机生成，因此不能说明质量或速度。没有使用 GPU、渲染角色，也没有公开部署。" }, reproducibility: PRIVATE },
  { id: "OAL-BUILD-01", system: "construction", kind: "reproducibility", status: "implemented", date: "2026-09-03", page: "/construction", evidence: "source", acceptance: "pending", version: "V0.7.1",
    question: { en: "Can others read and run the code?", zh: "他人能否阅读并运行代码？" },
    title: { en: "Construction Twin v0.7.1 reference code", zh: "Construction Twin v0.7.1 参考代码" },
    abstract: { en: "Links building models, schedules and site evidence, and reports an uncalibrated risk estimate.", zh: "连接建筑模型、进度与现场证据，并给出未经校准的风险估计。" },
    artifact: { label: { en: "Public repository", zh: "公开代码仓库" }, href: "https://github.com/weareoneconnection/oneaiconstractiontwin" }, commit: "d4a9e4683e7f5139ad694ae3a2963843c5c590e3",
    environment: { en: "Python and Next.js", zh: "Python 与 Next.js" }, method: { en: "Code and documents read; tests not run again in this review", zh: "查阅代码与文档，本次审阅未重新运行测试" },
    results: { en: "The project reports 31 tests and 29 browser tests.", zh: "项目报告有 31 项测试与 29 项浏览器测试。" },
    limitations: { en: "A pilot on sample projects. Forecasts are not for contractual use.", zh: "以示例项目进行的试点，预测不可用于合同。" }, reproducibility: { en: "The code is public and can be run by others.", zh: "代码公开，他人可以运行。" } },
  { id: "OAL-TRADE-01", system: "oneai-trading", kind: "negative", status: "research", date: "2026-11-16", page: "/trading", evidence: "simulation", acceptance: "refused",
    question: { en: "Do the strategies earn anything after costs?", zh: "扣除成本后，策略能否获利？" },
    title: { en: "Strategies showed no advantage after costs", zh: "策略在扣除成本后没有优势" },
    abstract: { en: "Backtests two strategy engines on historical market data.", zh: "用历史市场数据回测两个策略引擎。" },
    environment: { en: "Node.js", zh: "Node.js" }, baseline: { en: "No trading", zh: "不交易" }, method: { en: "Backtest on historical samples", zh: "历史样本回测" },
    results: { en: "Neither engine showed an advantage. Orders remain simulated by default.", zh: "两个引擎都没有优势，默认仍为模拟下单。" },
    limitations: { en: "Backtests only; the samples were not located for this review. Not investment advice.", zh: "只有回测，本次审阅未找到样本。不构成投资建议。" }, reproducibility: PRIVATE }
];

export type Hypothesis = { id: string; title: T; statement: T; refuted: T; href: string };
/** The five hypotheses of white paper V4.0, in its own words (Appendix B). None has been confirmed or refuted. */
export const hypotheses: readonly Hypothesis[] = [
  { id: "H1", title: { en: "Compositional intelligence", zh: "组合智能" }, statement: { en: "At equal total budget, an organised composition exceeds its best single component on goals that need several kinds of competence.", zh: "在总预算相等时，对需要多种本领的目标，有组织的整体优于其中最好的单个部件。" }, refuted: { en: "The 95% interval of the paired difference includes zero, or any field loses more than five points.", zh: "配对差的 95% 区间包含零，或任一领域损失超过五个百分点。" }, href: "/vision#hyp-1" },
  { id: "H2", title: { en: "Autonomous computing intelligence", zh: "自主计算智能" }, statement: { en: "Self-measured optimisation, within declared tolerance and under approval, lowers time or energy per correct result on machines and models not used for tuning.", zh: "在声明的容差之内并经批准，以自我测量为依据的优化，能在未用于调优的机器与模型上，降低每个正确结果的时间或能量。" }, refuted: { en: "The median gain is below 3% on most held-out devices, or numerical limits are exceeded.", zh: "在多数留出设备上增益中位数低于 3%，或超出数值界限。" }, href: "/vision#hyp-2" },
  { id: "H3", title: { en: "Autonomous intelligence genesis", zh: "自主智能创生" }, statement: { en: "Some governed infrastructure passes the Generation Test, and does better than the same people without it.", zh: "存在某个受治理的基础设施能通过创生检验，并优于同一批人不使用它时的成绩。" }, refuted: { en: "Repeated preregistered attempts across software, models and computation produce no replicated pass.", zh: "在软件、模型与计算三个方面反复进行事先登记的尝试，仍没有一次可复现的通过。" }, href: "/vision#hyp-3" },
  { id: "H4", title: { en: "Verification-bounded evolution", zh: "验证有界进化" }, statement: { en: "The sustained rate of replicable improvement grows with verification capacity and not with generation beyond it.", zh: "可复现改进的持续速率随验证能力增长；超过这一能力后，不随生成增长。" }, refuted: { en: "With verification held constant, replicated improvements rise in proportion to generation.", zh: "在验证保持不变时，可复现的改进随生成成比例增加。" }, href: "/vision#hyp-4" },
  { id: "H5", title: { en: "Digital–physical intelligence transfer", zh: "数字—物理智能迁移" }, statement: { en: "The share of performance kept in physical use can be predicted, and verified feedback improves the prediction.", zh: "在物理使用中保留的表现比例可以预测，且经验证的反馈会改进预测。" }, refuted: { en: "The difference exceeds ten points on most tasks, or does not shrink over rounds of feedback.", zh: "在多数任务上差值超过十个百分点，或不随反馈轮次缩小。" }, href: "/vision#hyp-5" }
];
