import { readFileSync } from "node:fs";
import { join } from "node:path";
import v3 from "@/content/vision/edition.json";
import v3Figures from "@/content/vision/figures.json";
import v4 from "@/content/vision/v4/edition.json";
import v4Figures from "@/content/vision/v4/figures.json";
import type { Locale } from "@/lib/i18n";
import { parseManuscript, plain, type Block, type Chapter, type Part, type StatusCode } from "@/lib/vision/parse.mjs";

/**
 * Every edition stays readable. Version 3.0 keeps its original files and addresses; its page is
 * /vision/v3 because the locale proxy skips any path that contains a dot.
 */
export type EditionId = "v3" | "v4";
export const CURRENT: EditionId = "v4";
const editions = {
  v3: { meta: v3, figures: v3Figures, path: "/vision/v3", assets: "/vision", manuscript: (l: string) => ["ONEAI_LABS_VISION_WHITEPAPER_" + l + ".md"] },
  v4: { meta: v4, figures: v4Figures, path: "/vision", assets: "/vision/v4", manuscript: (l: string) => ["v4", "ONEAI_LABS_VISION_WHITEPAPER_V4_" + l + ".md"] }
} as const;
export const editionMeta = (id: EditionId) => editions[id].meta;
export const editionPath = (id: EditionId) => editions[id].path;

/** The web edition and the PDF are rendered from the same manuscript files. */
export function loadPaper(locale: Locale, id: EditionId): { parts: Part[] } {
  return parseManuscript(readFileSync(join(process.cwd(), "content", "vision", ...editions[id].manuscript(locale.toUpperCase())), "utf8"));
}

export type FigureMeta = { h: number; dark: boolean; kind: string; en: string; zh: string };
export const figureMeta = (n: number, id: EditionId): FigureMeta => (editions[id].figures as Record<string, FigureMeta>)[String(n)];
export const figureSrc = (n: number, locale: Locale, id: EditionId) => `${editions[id].assets}/figures/${locale}/fig-${String(n).padStart(2, "0")}.svg`;
export const pdfPath = (locale: Locale, id: EditionId) => `/whitepapers/${editions[id].meta[locale].file}`;
export const ogPath = (locale: Locale, id: EditionId) => `${editions[id].assets}/og-${locale}.png`;

export type ArchitectureSystem = {
  name: string; responsibility: string; never: string; receives: string; produces: string; status: StatusCode[];
};

/** The interactive architecture reads Table A.1, so it cannot drift from the paper. */
export function architectureSystems(parts: Part[]): ArchitectureSystem[] {
  const appendix = parts.flatMap((part) => part.chapters).find((chapter: Chapter) => chapter.id === "appa");
  const table = appendix?.blocks.find((block: Block) => block.type === "table");
  if (!table || table.type !== "table") throw new Error("Table A.1 is missing from the vision manuscript");
  return table.rows.map((row) => ({
    name: plain(row[0]),
    responsibility: plain(row[1]),
    never: plain(row[2]),
    receives: plain(row[3]),
    produces: plain(row[4]),
    status: [...row[5].matchAll(/\{([VIRPLU])\}/g)].map((match) => match[1] as StatusCode)
  }));
}
