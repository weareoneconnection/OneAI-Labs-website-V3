import type { Locale } from "@/lib/i18n";
import type { Maturity } from "@/data/strategy/registry";

/**
 * OneGPU on two tracks. Figures were read in the project records on 19 December 2026.
 * Modes were measured in different tests, so each keeps its own conditions. Only the accuracy
 * figures share one test and may be compared directly.
 */
type T = Record<Locale, string>;
const NM: T = { en: "Not measured", zh: "未测量" };
const BATTERY: T = { en: "On battery, with memory swapping. Only the ratio is meaningful", zh: "使用电池供电，且有内存交换，只有比值有意义" };
const PAIRED: T = { en: "Two rounds in opposite order", zh: "两轮，顺序相反" };

export type Mode = { id: string; name: string; /** Maturity is given for our own modes only; nobody here may grade an outside library. */
  state: { text: T; maturity?: Maturity }; use: T; speed: T; accuracy: T; context: T; concurrency: T; device: T; cache: T; statistics: T };
export const modes: readonly Mode[] = [
  { id: "v112-exact", name: "V112 Exact", state: { text: { en: "Default. Operations approval pending", zh: "默认模式，待运营批准" }, maturity: "implemented" },
    use: { en: "32-bit arithmetic throughout. The yardstick for the other serving modes.", zh: "全程使用 32 位运算，是其他服务模式的衡量标准。" },
    speed: { en: "The reference, 1×", zh: "作为参照，1×" }, accuracy: { en: "At most 0.00011 from 64-bit arithmetic on ten of eleven prompts. 0.0097 on the eleventh", zh: "十一个提示词中有十个与 64 位运算相差不超过 0.00011，另一个为 0.0097" },
    context: { en: "32 to 8,192 tokens", zh: "32 至 8,192 词元" }, concurrency: { en: "1 and 4 clients", zh: "1 个与 4 个客户端" }, device: BATTERY, cache: { en: "32-bit", zh: "32 位" }, statistics: PAIRED },
  { id: "v112-accurate", name: "V112 Accurate", state: { text: { en: "Optional. Operations approval pending", zh: "可选模式，待运营批准" }, maturity: "implemented" },
    use: { en: "Reads prompts faster and stays inside a declared error limit.", zh: "更快读取提示词，并保持在声明的误差界限之内。" },
    speed: { en: "Prompts 1.45 to 1.70 times Exact. Writing the answer is no faster", zh: "读取提示词为精确模式的 1.45 至 1.70 倍，生成回答没有变快" }, accuracy: { en: "1 of 656 points over the limit", zh: "656 个检查点中有 1 个超限" },
    context: { en: "1,024, 4,096 and 8,192 tokens", zh: "1,024、4,096 与 8,192 词元" }, concurrency: { en: "1 and 4 clients. 8,192 tokens with 1 only", zh: "1 个与 4 个客户端，8,192 词元只测了 1 个" }, device: BATTERY, cache: { en: "32-bit", zh: "32 位" }, statistics: PAIRED },
  { id: "v112-fast", name: "V112 Fast", state: { text: { en: "Working version, not merged. Release refused by design", zh: "工作版本，尚未合并，按设计不予发布批准" }, maturity: "research" },
    use: { en: "16-bit products for speed. The release check refuses it whatever the evidence.", zh: "以 16 位乘积换取速度。无论证据如何，发布检查都会拒绝它。" },
    speed: { en: "Prompts 2.48 to 3.34 times Exact", zh: "读取提示词为精确模式的 2.48 至 3.34 倍" }, accuracy: { en: "120 of 656 points over the limit", zh: "656 个检查点中有 120 个超限" },
    context: { en: "1,024, 4,096 and 8,192 tokens", zh: "1,024、4,096 与 8,192 词元" }, concurrency: { en: "1 and 4 clients. 8,192 tokens with 1 only", zh: "1 个与 4 个客户端，8,192 词元只测了 1 个" }, device: BATTERY, cache: { en: "32-bit", zh: "32 位" }, statistics: PAIRED },
  { id: "v111", name: "V111 High performance", state: { text: { en: "Merged. For local use, not for serving", zh: "已合并，供本机使用，不用于对外服务" }, maturity: "verified" },
    use: { en: "The fastest local setting, compared with mlx-lm in a separate test.", zh: "最快的本机设置，在另一项测试中与 mlx-lm 比较。" },
    speed: { en: "60.5 tok/s for one request, 301.7 tok/s for eight together", zh: "单个请求 60.5 词元/秒，八个请求合计 301.7 词元/秒" }, accuracy: { en: "Output identical bit for bit to the version before it. Not scored against the V112 limit", zh: "输出与前一版本逐位相同，未按 V112 的界限评分" },
    context: { en: "1K, 4K and 8K tokens", zh: "1K、4K 与 8K 词元" }, concurrency: { en: "1, 4 and 8 requests", zh: "1、4 与 8 个请求" }, device: { en: "Not recorded. Results move by about 2%", zh: "未记录，结果浮动约 2%" }, cache: { en: "16-bit", zh: "16 位" }, statistics: { en: "Best of several runs", zh: "取多次运行的最好值" } },
  { id: "mlx-default", name: "MLX default", state: { text: { en: "Outside library, mlx-lm 0.31.3", zh: "外部开源库，mlx-lm 0.31.3" } },
    use: { en: "A strong open library with its usual 16-bit setting.", zh: "成熟的开源库，采用其常用的 16 位设置。" },
    speed: { en: "61.7 tok/s for one request and 200.0 tok/s for eight, in the V111 test", zh: "在 V111 的测试中，单个请求 61.7 词元/秒，八个请求合计 200.0 词元/秒" }, accuracy: { en: "656 of 656 points over our limit, which it was never designed to meet", zh: "656 个检查点全部超出我们的界限，而它本来就不是为满足该界限设计的" },
    context: { en: "32 to 8,192 tokens", zh: "32 至 8,192 词元" }, concurrency: { en: "1, 4 and 8 requests", zh: "1、4 与 8 个请求" }, device: { en: "Same computer. Power state not recorded", zh: "同一台电脑，供电状态未记录" }, cache: { en: "Library default", zh: "该库的默认设置" }, statistics: { en: "Best of several runs for speed", zh: "速度取多次运行的最好值" } },
  { id: "mlx-fp32", name: "MLX 32-bit", state: { text: { en: "Outside library, mlx-lm 0.31.3", zh: "外部开源库，mlx-lm 0.31.3" } },
    use: { en: "The same library set to 32-bit arithmetic, for accuracy only.", zh: "同一个库设为 32 位运算，只用于比较精度。" },
    speed: NM, accuracy: { en: "152 of 656 points over the limit", zh: "656 个检查点中有 152 个超限" },
    context: { en: "32 to 8,192 tokens", zh: "32 至 8,192 词元" }, concurrency: { en: "One request", zh: "单个请求" }, device: { en: "Same computer. Power state not recorded", zh: "同一台电脑，供电状态未记录" }, cache: { en: "Not recorded", zh: "未记录" }, statistics: { en: "One pass over 41 prompts", zh: "对 41 个提示词运行一遍" } }
];

/** One test, one model, one limit: the only place where the modes share an axis. */
export const accuracyTest = { points: 656, over: [["v112-accurate", 1], ["v112-fast", 120], ["mlx-fp32", 152], ["mlx-default", 656]] as const };

/** Track B. Every version is an open draft that nobody has merged; every result came from a CPU. */
export type Draft = { version: string; name: T; built: T; result: T; open: T };
export const drafts: readonly Draft[] = [
  { version: "V113", name: { en: "Universal Compute", zh: "通用计算" }, built: { en: "Three graphics operations in OneIR", zh: "用 OneIR 描述三种图形运算" }, result: { en: "The simulator agreed with the reference on 3 of 3 scenes. A faster tile size failed its stability check", zh: "模拟器在 3 个场景中全部与参考一致；更快的分块大小未通过稳定性检查" }, open: { en: "Never run on a GPU", zh: "从未在 GPU 上运行" } },
  { version: "V114", name: { en: "Graphics Compute", zh: "图形计算" }, built: { en: "Clipping, tiles, textures and simple light", zh: "裁剪、分块、纹理与简单光照" }, result: { en: "No pixel assigned to the wrong triangle in six settings", zh: "六种设置下，没有像素归错三角形" }, open: { en: "GPU code has not been compiled", zh: "GPU 代码尚未编译" } },
  { version: "V115", name: { en: "Graphics Runtime", zh: "图形运行时" }, built: { en: "Physically based materials, beside tensor work", zh: "基于物理的材质，并与张量计算并行安排" }, result: { en: "Largest colour error 0.00000143", zh: "最大颜色误差 0.00000143" }, open: { en: "Not production concurrency", zh: "不等于生产环境的并发" } },
  { version: "V116", name: { en: "Unified AI & Graphics", zh: "AI 与图形统一" }, built: { en: "One shared memory for geometry, avatars and video", zh: "几何、数字形象与视频共用一份内存" }, result: { en: "Three mixed rounds matched the reference", zh: "三轮混合任务与参考一致" }, open: { en: "No real model has run beside it", zh: "尚未与真实模型一同运行" } },
  { version: "V117", name: { en: "Intelligent Compute Fabric", zh: "智能计算网络" }, built: { en: "Memory reuse and separate workers", zh: "内存复用与相互独立的执行者" }, result: { en: "63.4% less logical memory in one CPU test", zh: "在一项 CPU 测试中，逻辑内存减少 63.4%" }, open: { en: "Not a measurement of GPU memory", zh: "不是显存测量结果" } },
  { version: "V118", name: { en: "Hardware-Verified Compute", zh: "硬件验证计算" }, built: { en: "Tools to time and review a real GPU", zh: "为真实 GPU 计时与审查的工具" }, result: { en: "OneYi kept the existing setting, because faster ones were unstable", zh: "更快的设置不稳定，因此 OneYi 保留了原有设置" }, open: { en: "The name is its goal. No hardware has been verified", zh: "名称只是目标，尚未验证任何硬件" } }
];

export const evolution: readonly { name: T; text: T; maturity: Maturity }[] = [
  { name: { en: "AI inference", zh: "AI 推理" }, text: { en: "Runs on Apple GPUs", zh: "已在苹果 GPU 上运行" }, maturity: "verified" },
  { name: { en: "Universal compute", zh: "通用计算" }, text: { en: "Draft, CPU only", zh: "草案，仅在 CPU 上" }, maturity: "research" },
  { name: { en: "Graphics runtime", zh: "图形运行时" }, text: { en: "Draft, CPU only", zh: "草案，仅在 CPU 上" }, maturity: "research" },
  { name: { en: "Unified AI & graphics", zh: "AI 与图形统一" }, text: { en: "Draft, CPU only", zh: "草案，仅在 CPU 上" }, maturity: "research" },
  { name: { en: "Intelligent compute fabric", zh: "智能计算网络" }, text: { en: "Draft, CPU only", zh: "草案，仅在 CPU 上" }, maturity: "research" },
  { name: { en: "Hardware research", zh: "硬件研究" }, text: { en: "Simulated circuits. No FPGA, no chip", zh: "仿真电路，没有 FPGA，也没有芯片" }, maturity: "research" }
];
