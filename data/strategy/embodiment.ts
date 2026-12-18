import type { Locale } from "@/lib/i18n";
import type { Maturity } from "@/data/strategy/registry";

type T = Record<Locale, string>;
export type Faculty = { name: T; text: T; maturity: Maturity };

/** Layer 01. Faculties of the digital human, as found in the project on 6 November 2026. */
export const virtual: readonly Faculty[] = [
  { name: { en: "Identity and personality", zh: "身份与性格" }, text: { en: "A defined character that says it is artificial.", zh: "有明确设定的角色，并表明自己是人工智能。" }, maturity: "implemented" },
  { name: { en: "Conversation", zh: "对话" }, text: { en: "Listens, replies and stops when interrupted. Language comes from outside models.", zh: "能倾听、回应，并在被打断时停下。语言能力来自外部模型。" }, maturity: "implemented" },
  { name: { en: "Memory", zh: "记忆" }, text: { en: "Kept only with consent, and can be erased.", zh: "只在获得同意后保存，并且可以删除。" }, maturity: "implemented" },
  { name: { en: "Voice and face", zh: "声音与面容" }, text: { en: "Streamed speech drives the lips of a 3D character.", zh: "流式语音驱动三维角色的口型。" }, maturity: "implemented" },
  { name: { en: "Gesture and behaviour", zh: "动作与行为" }, text: { en: "Gestures exist as cues. The body does not yet plan its own movement.", zh: "动作目前只是提示信号，身体还不能自行规划动作。" }, maturity: "research" },
  { name: { en: "Sight and surroundings", zh: "视觉与环境" }, text: { en: "It cannot see a person or a room. A shared virtual space is still an idea.", zh: "它看不到人，也看不到房间。共享的虚拟空间仍只是构想。" }, maturity: "planned" }
];

/** Layer 02. Nothing here exists yet. The order is the order in which it would have to be earned. */
export const physical: readonly { name: T; text: T }[] = [
  { name: { en: "Perceive", zh: "感知" }, text: { en: "Sight, touch, force and sound, with their uncertainty", zh: "视觉、触觉、力与声音，并带有不确定度" } },
  { name: { en: "Locate", zh: "定位" }, text: { en: "Objects, people and its own body in space", zh: "空间中的物体、人与自己的身体" } },
  { name: { en: "Predict", zh: "预测" }, text: { en: "A model of what is likely to happen next", zh: "对接下来可能发生之事的模型" } },
  { name: { en: "Plan", zh: "规划" }, text: { en: "Steps rehearsed in simulation first", zh: "先在仿真中演练每个步骤" } },
  { name: { en: "Move", zh: "运动" }, text: { en: "Control fast enough to stay stable", zh: "足够快、能够保持稳定的控制" } }
];

/** Layer 03. Long-term intention only. */
export const manufacturing: readonly { name: T; text: T }[] = [
  { name: { en: "Design", zh: "设计" }, text: { en: "Parts described with their purpose and tolerances", zh: "写明用途与公差的部件" } },
  { name: { en: "Simulate", zh: "仿真" }, text: { en: "Strength, heat and assembly tested before cutting", zh: "加工之前检验强度、热与装配" } },
  { name: { en: "Schedule", zh: "排产" }, text: { en: "Machines, people and material planned together", zh: "统一安排机器、人员与材料" } },
  { name: { en: "Make", zh: "制造" }, text: { en: "Robots and people working under one set of limits", zh: "机器人与人在同一套限制下协作" } },
  { name: { en: "Inspect", zh: "检验" }, text: { en: "Measured by a party that does not run production", zh: "由不负责生产的一方测量" } },
  { name: { en: "Learn", zh: "学习" }, text: { en: "Each part carries its record back to the design", zh: "每个部件把自己的记录带回设计" } }
];

export const loop: readonly { name: T; text: T; maturity: Maturity }[] = [
  { name: { en: "Digital intelligence", zh: "数字智能" }, text: { en: "Forms a goal and a plan", zh: "形成目标与计划" }, maturity: "implemented" },
  { name: { en: "Simulation", zh: "仿真" }, text: { en: "Rehearses it and states the expected result", zh: "演练计划，并写明预期结果" }, maturity: "long" },
  { name: { en: "Physical execution", zh: "物理执行" }, text: { en: "Acts inside a protected boundary", zh: "在受保护的边界内行动" }, maturity: "long" },
  { name: { en: "Verified feedback", zh: "已验证反馈" }, text: { en: "Compares what happened with what was expected", zh: "比较实际发生与预期之间的差别" }, maturity: "long" },
  { name: { en: "Knowledge", zh: "知识" }, text: { en: "Keeps what was confirmed, including failures", zh: "保留已确认的内容，包括失败" }, maturity: "research" },
  { name: { en: "Better intelligence", zh: "更好的智能" }, text: { en: "Proposes an improvement for people to approve", zh: "提出改进，由人批准" }, maturity: "research" }
];

export const safeguards: readonly { name: T; text: T }[] = [
  { name: { en: "A separate safety system", zh: "独立的安全系统" }, text: { en: "Limits on force, speed and space run on their own hardware. The intelligence can request an action and can never loosen a limit.", zh: "力、速度与空间的限制运行在自己的硬件上。智能可以请求动作，但永远不能放宽限制。" } },
  { name: { en: "A person can take over", zh: "人可以接管" }, text: { en: "Control passes to a person at once, without asking the system for agreement.", zh: "控制权立即交给人，无须征得系统同意。" } },
  { name: { en: "A stop that always works", zh: "始终有效的急停" }, text: { en: "Emergency stop removes power by a physical route that software cannot block.", zh: "急停通过物理通路切断动力，软件无法阻止。" } }
];
