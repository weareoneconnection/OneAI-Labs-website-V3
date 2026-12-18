import { readFileSync } from "node:fs";
import { join } from "node:path";
import edition from "@/content/vision/edition.json";
import figures from "@/content/vision/figures.json";
import type { Locale } from "@/lib/i18n";
import { parseManuscript, plain, type Block, type Chapter, type Part, type StatusCode } from "@/lib/vision/parse.mjs";

/** The web edition and the PDF are rendered from the same manuscript files. */
export function loadPaper(locale: Locale): { parts: Part[] } {
  const file = locale === "zh" ? "ONEAI_LABS_VISION_WHITEPAPER_ZH.md" : "ONEAI_LABS_VISION_WHITEPAPER_EN.md";
  return parseManuscript(readFileSync(join(process.cwd(), "content", "vision", file), "utf8"));
}

export type FigureMeta = { h: number; dark: boolean; kind: string; en: string; zh: string };
export const figureMeta = (n: number): FigureMeta => (figures as Record<string, FigureMeta>)[String(n)];
export const figureSrc = (n: number, locale: Locale) => `/vision/figures/${locale}/fig-${String(n).padStart(2, "0")}.svg`;
export const pdfPath = (locale: Locale) => `/whitepapers/${edition[locale].file}`;
export { edition };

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
