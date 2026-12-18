import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { test } from "node:test";
import { parseManuscript, inline, plain, STATUS } from "../lib/vision/parse.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const file = { en: "content/vision/ONEAI_LABS_VISION_WHITEPAPER_EN.md", zh: "content/vision/ONEAI_LABS_VISION_WHITEPAPER_ZH.md" };
const source = { en: read(file.en), zh: read(file.zh) };
const doc = { en: parseManuscript(source.en), zh: parseManuscript(source.zh) };
const chapters = (lang) => doc[lang].parts.flatMap((part) => part.chapters);
const blocks = (lang) => chapters(lang).flatMap((chapter) => chapter.blocks);

test("the paper has six parts, 24 chapters and seven appendices in both languages", () => {
  for (const lang of ["en", "zh"]) {
    assert.equal(doc[lang].parts.filter((part) => part.numeral).length, 6);
    assert.equal(chapters(lang).filter((chapter) => chapter.id.startsWith("ch")).length, 24);
    assert.equal(chapters(lang).filter((chapter) => chapter.id.startsWith("app")).length, 7);
  }
});

test("both editions have the same structure", () => {
  const shape = (lang) => chapters(lang).map((chapter) => [chapter.id, chapter.blocks.map((block) => block.type)]);
  assert.deepEqual(shape("en"), shape("zh"));
});

test("both editions give every claim the same maturity label", () => {
  const labels = (lang) => chapters(lang).map((chapter) => [chapter.id, [...JSON.stringify(chapter.blocks).matchAll(/\{([VIRPLU])\}/g)].map((m) => m[1]).sort().join("")]);
  assert.deepEqual(labels("en"), labels("zh"));
});

test("every internal link and citation resolves", () => {
  for (const lang of ["en", "zh"]) {
    const ids = new Set(["cover", "fig-01"]);
    for (const part of doc[lang].parts) { ids.add(part.id); for (const chapter of part.chapters) { ids.add(chapter.id); for (const block of chapter.blocks) { if (block.id) ids.add(block.id); if (block.type === "refs") block.items.forEach((item) => ids.add(`ref-${item.n}`)); } } }
    const walk = (value) => {
      if (typeof value === "string") { const visit = (tokens) => tokens.forEach((token) => { if (token.c) visit(token.c); if (token.href?.startsWith("#")) assert.ok(ids.has(token.href.slice(1)), `${lang}: ${token.href}`); }); visit(inline(value)); }
      else if (Array.isArray(value)) value.forEach(walk);
      else if (value && typeof value === "object") Object.values(value).forEach(walk);
    };
    walk(blocks(lang));
  }
});

test("all 25 figures exist in both languages with captions and safe SVG", () => {
  const captions = JSON.parse(read("content/vision/figures.json"));
  assert.equal(Object.keys(captions).length, 25);
  for (const lang of ["en", "zh"]) {
    const files = readdirSync(new URL(`../public/vision/figures/${lang}`, import.meta.url)).filter((name) => name.endsWith(".svg"));
    assert.equal(files.length, 25);
    for (const name of files) assert.doesNotMatch(read(`public/vision/figures/${lang}/${name}`), /<script|onload=|https?:\/\/(?!www\.w3\.org)/i);
    for (const n of Object.keys(captions)) assert.ok(captions[n][lang].length > 8);
  }
});

test("hardware concepts are labelled as concepts", () => {
  for (const n of ["11", "17", "18"]) {
    assert.match(read(`public/vision/figures/en/fig-${n}.svg`), /CONCEPTUAL ILLUSTRATION/i);
    assert.match(read(`public/vision/figures/zh/fig-${n}.svg`), /概念示意图/);
  }
});

test("the withdrawn programme name appears nowhere in the publication", () => {
  const banned = new RegExp(["Global", "Infra"].join("\\s*"), "i");
  for (const lang of ["en", "zh"]) {
    assert.doesNotMatch(source[lang], banned);
    for (const name of readdirSync(new URL(`../public/vision/figures/${lang}`, import.meta.url))) assert.doesNotMatch(read(`public/vision/figures/${lang}/${name}`), banned);
  }
  for (const path of ["data/ecosystem.ts", "data/nav.ts", "components/vision/ArchitectureExplorer.tsx", "components/vision/VisionPaper.tsx"]) assert.doesNotMatch(read(path), banned);
});

test("official lines are unchanged and the WAOC boundary is stated", () => {
  for (const lang of ["en", "zh"]) assert.match(source[lang], /ONE ORIGIN\. INFINITE INTELLIGENCE\./);
  assert.match(source.en, /OneAI Labs creates and advances intelligence\. WAOC envisions a more connected civilization\./);
  assert.match(source.en, /WAOC is not a product of OneAI Labs/);
  assert.match(read("components/vision/VisionPaper.tsx"), /WE ARE ONE CONNECTION\./);
});

test("the interactive architecture covers the systems of Table A.1", () => {
  const explorer = read("components/vision/ArchitectureExplorer.tsx");
  for (const lang of ["en", "zh"]) {
    const table = chapters(lang).find((chapter) => chapter.id === "appa").blocks.find((block) => block.type === "table");
    const names = table.rows.map((row) => plain(row[0]));
    for (const [, list] of explorer.matchAll(/names: \[([^\]]+)\]/g)) for (const [, name] of list.matchAll(/"([^"]+)"/g)) assert.ok(names.includes(name), `${lang}: ${name}`);
    assert.ok(names.includes("Independent Verifier"));
    for (const row of table.rows) assert.match(row[5], /\{[VIRPLU]\}/);
  }
  assert.equal(Object.keys(STATUS).length, 6);
});

test("PDF editions, entrances and sitemap are in place", () => {
  const edition = JSON.parse(read("content/vision/edition.json"));
  for (const lang of ["en", "zh"]) {
    const url = new URL(`../public/whitepapers/${edition[lang].file}`, import.meta.url);
    assert.ok(existsSync(url)); assert.ok(statSync(url).size > 1e6);
    assert.equal(readFileSync(url).subarray(0, 5).toString(), "%PDF-");
    assert.ok(existsSync(new URL(`../public/vision/og-${lang}.png`, import.meta.url)));
  }
  assert.match(read("app/sitemap.ts"), /"\/vision"/);
  for (const path of ["data/nav.ts", "components/layout/Footer.tsx", "components/v8/ConnectedFuture.tsx", "components/v7/EditorialPages.tsx"]) assert.match(read(path), /"\/vision"/);
  assert.match(read("components/v8/ConnectedFuture.tsx"), /Explore Our Ultimate Vision/);
});
