export type StatusCode = "V" | "I" | "R" | "P" | "L" | "U";
export type Inline =
  | { t: "text"; v: string }
  | { t: "b" | "i"; c: Inline[] }
  | { t: "status"; v: StatusCode }
  | { t: "cite" | "url" | "ref"; v: string; href: string };
export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; id: string; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; number: string | null; id: string | null; head: string[]; rows: string[][] }
  | { type: "figure"; id: string; n: number }
  | { type: "define" | "key" | "note" | "formula"; lines: string[] }
  | { type: "rq"; id: string; n: string; question: string; rows: [string, string][] }
  | { type: "refs"; items: { n: number; text: string }[] };
export interface Chapter { id: string; label: string | null; title: string; blocks: Block[] }
export interface Part { id: string; numeral: string | null; title: string | null; epigraph: string | null; chapters: Chapter[] }
export function inline(text: string): Inline[];
export function parseManuscript(source: string): { parts: Part[] };
export function plain(text: string): string;
export const STATUS: Record<StatusCode, { en: string; zh: string }>;
export const CITE: RegExp;
