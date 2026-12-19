import type { Locale } from "@/lib/i18n";

/**
 * White paper editions. `current` is the only edition offered to readers. An edition is added
 * here after its release is approved, never before. Checksums are read from the files at build.
 */
type T = Record<Locale, string>;
export type Edition = { version: string; path: string; date: string; dateLabel: T; title: T; files: T; changes: T };

export const current: Edition = {
  version: "4.0",
  path: "/vision",
  date: "2026-12-19",
  dateLabel: { en: "19 December 2026", zh: "2026 年 12 月 19 日" },
  title: { en: "OneAI Labs Ω: The Foundational Architecture of Autonomous Intelligence", zh: "OneAI Labs Ω：自主智能的基础架构" },
  files: { en: "OneAI-Labs-Omega-Vision-White-Paper-V4.0-EN.pdf", zh: "OneAI-Labs-Omega-Vision-White-Paper-V4.0-CN.pdf" },
  changes: { en: "Now 28 chapters and eight appendices. Adds Autonomous Intelligence Genesis as a research programme that can fail, five hypotheses with the result that would refute each, OneChip and OneComputer Ω as staged designs, and more negative results.", zh: "扩充为 28 章与八个附录。新增“自主智能创生”这一可以失败的研究纲领、五个写明证伪条件的假设、OneChip 与 OneComputer Ω 的分阶段设计，以及更多负面结果。" }
};

const v3: Edition = {
  version: "3.0",
  path: "/vision/v3",
  date: "2026-12-18",
  dateLabel: { en: "18 December 2026", zh: "2026 年 12 月 18 日" },
  title: { en: "OneAI Labs Ω: The Foundational Architecture of Future Intelligence", zh: "OneAI Labs Ω：未来智能的基础架构" },
  files: { en: "oneai-labs-vision-v3.0-en.pdf", zh: "oneai-labs-vision-v3.0-zh.pdf" },
  changes: { en: "First public edition. Six parts, 24 chapters, seven appendices and ten research questions.", zh: "首个公开版本，含六篇、24 章、七个附录与十个研究问题。" }
};
/** Superseded editions, newest first. They stay available after a new edition is released. */
export const previous: readonly Edition[] = [v3];
