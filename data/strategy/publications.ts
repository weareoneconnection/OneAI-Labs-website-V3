import type { Locale } from "@/lib/i18n";

/**
 * White paper editions. `current` is the only edition offered to readers. An edition is added
 * here after its release is approved, never before. Checksums are read from the files at build.
 */
type T = Record<Locale, string>;
export type Edition = { version: string; date: string; dateLabel: T; title: T; files: T; changes: T; pages?: Record<Locale, number> };

export const current: Edition = {
  version: "3.0",
  date: "2026-12-18",
  dateLabel: { en: "18 December 2026", zh: "2026 年 12 月 18 日" },
  title: { en: "OneAI Labs Ω: The Foundational Architecture of Future Intelligence", zh: "OneAI Labs Ω：未来智能的基础架构" },
  files: { en: "oneai-labs-vision-v3.0-en.pdf", zh: "oneai-labs-vision-v3.0-zh.pdf" },
  changes: { en: "First public edition. Six parts, 24 chapters, seven appendices and ten research questions.", zh: "首个公开版本，含六篇、24 章、七个附录与十个研究问题。" }
};
/** Superseded editions, newest first. They stay available after a new edition is released. */
export const previous: readonly Edition[] = [];
