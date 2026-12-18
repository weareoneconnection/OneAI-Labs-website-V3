import type { Locale } from "@/lib/i18n";
import type { Maturity } from "@/data/strategy/registry";

type T = Record<Locale, string>;
/** OneVideo target architecture, checked against the project record on 18 December 2026. */
export type Department = { id: string; name: T; now: T; next: T; maturity: Maturity };

export const departments: readonly Department[] = [
  { id: "director", name: { en: "Autonomous Director", zh: "自主导演" }, maturity: "planned", now: { en: "One planner prepares the episode. A person reviews the storyboard.", zh: "由单个规划器准备一集内容，分镜由人审阅。" }, next: { en: "A crew of specialised agents that plan, question and revise together.", zh: "由多个专职智能体共同规划、质疑与修改。" } },
  { id: "script", name: { en: "Script intelligence", zh: "剧本智能" }, maturity: "implemented", now: { en: "Writes short-drama scripts with beats, dialogue and sequels.", zh: "编写带有节拍、对白与续集的短剧剧本。" }, next: { en: "A story bible that holds across a season.", zh: "贯穿整季的故事设定集。" } },
  { id: "data", name: { en: "Cinematic data model", zh: "影视数据模型" }, maturity: "research", now: { en: "Characters, shots and captions are stored as structured parts.", zh: "角色、镜头与字幕以结构化方式保存。" }, next: { en: "One shared description of story, scene, shot, sound and edit.", zh: "用统一的描述涵盖故事、场景、镜头、声音与剪辑。" } },
  { id: "shots", name: { en: "Storyboard and shot planning", zh: "分镜与镜头规划" }, maturity: "implemented", now: { en: "Plans shots for review, with a choice of camera language.", zh: "规划镜头供人审阅，并可选择镜头语言。" }, next: { en: "Control over several key frames within a shot.", zh: "在一个镜头内控制多个关键帧。" } },
  { id: "continuity", name: { en: "Character and scene continuity", zh: "角色与场景连续性" }, maturity: "implemented", now: { en: "Reference images and continuity modes help a character stay recognisable. They do not guarantee it.", zh: "参考图与连续性模式帮助角色保持可辨认，但不作保证。" }, next: { en: "Automatic checks on face, wardrobe, props and place.", zh: "自动检查面容、服装、道具与地点。" } },
  { id: "onevision", name: { en: "OneVision", zh: "OneVision" }, maturity: "planned", now: { en: "Pictures are made by outside video models.", zh: "画面由外部视频模型生成。" }, next: { en: "Our own layer for judging motion, physics and framing.", zh: "自有的视觉层，用于判断运动、物理与构图。" } },
  { id: "editing", name: { en: "Professional editing", zh: "专业剪辑" }, maturity: "research", now: { en: "Drafts, undo, versions, sentence commands and four colour presets.", zh: "支持草稿、撤销、版本、语句指令与四种调色预设。" }, next: { en: "A true multi-track timeline. Today’s timeline is read-only.", zh: "真正的多轨时间线，目前的时间线只能查看。" } },
  { id: "audio", name: { en: "Audio and voice", zh: "音频与声音" }, maturity: "implemented", now: { en: "Dialogue is generated together with the picture.", zh: "对白与画面一同生成。" }, next: { en: "Checks on lip movement and sound, then dubbing.", zh: "检查口型与音质，再发展配音。" } },
  { id: "orchestration", name: { en: "Production orchestration", zh: "制作编排" }, maturity: "research", now: { en: "Single shots can be made again without starting over.", zh: "可以单独重做某个镜头，无须从头开始。" }, next: { en: "A task graph that can recover and share work among people.", zh: "可恢复、可供多人分工的任务图。" } },
  { id: "quality", name: { en: "Quality-driven production loop", zh: "质量驱动的制作循环" }, maturity: "research", now: { en: "Checks captions and dialogue before delivery.", zh: "交付前检查字幕与对白。" }, next: { en: "Judges each take and repairs only what failed.", zh: "评判每次生成，只修复未通过的部分。" } },
  { id: "delivery", name: { en: "Final delivery", zh: "最终交付" }, maturity: "implemented", now: { en: "Exports an episode with an AI-generated mark and can send it to video platforms.", zh: "导出带有 AI 生成标识的成片，并可发送到视频平台。" }, next: { en: "Masters that meet professional delivery specifications.", zh: "符合专业交付规格的母版。" } }
];
