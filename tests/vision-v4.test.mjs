// Version 4.0 is the current edition. Version 3.0 stays available, unchanged, at /vision/v3.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { test } from "node:test";
import { parseManuscript, inline } from "../lib/vision/parse.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const langs = ["en", "zh"], base = "publication/v4", content = "content/vision/v4", figures = "public/vision/v4/figures";
const source = Object.fromEntries(langs.map((l) => [l, read(`${content}/ONEAI_LABS_VISION_WHITEPAPER_V4_${l.toUpperCase()}.md`)]));
const doc = Object.fromEntries(langs.map((l) => [l, parseManuscript(source[l])]));
const chapters = (l) => doc[l].parts.flatMap((part) => part.chapters);
const blocks = (l) => chapters(l).flatMap((chapter) => chapter.blocks);
const figure = (l, n) => read(`${figures}/${l}/fig-${String(n).padStart(2, "0")}.svg`);

test("V4 has six parts, 28 chapters and eight appendices in both languages", () => {
  for (const l of langs) {
    assert.equal(doc[l].parts.filter((part) => part.numeral).length, 6);
    assert.equal(chapters(l).filter((c) => c.id.startsWith("ch")).length, 28);
    assert.equal(chapters(l).filter((c) => c.id.startsWith("app")).length, 8);
  }
});

test("V4 editions match in structure, labels, citations and table shape", () => {
  const shape = (l) => chapters(l).map((c) => [c.id, c.blocks.map((b) => [b.type, b.id ?? "", b.rows?.length ?? 0])]);
  assert.deepEqual(shape("en"), shape("zh"));
  const marks = (l, re) => chapters(l).map((c) => [c.id, [...JSON.stringify(c.blocks).matchAll(re)].map((m) => m[1]).sort().join(" ")]);
  assert.deepEqual(marks("en", /\{([VIRPLU])\}/g), marks("zh", /\{([VIRPLU])\}/g));
  assert.deepEqual(marks("en", /\[(\d{1,3}(?:[-–, ]+\d{1,3})*)\]/g), marks("zh", /\[(\d{1,3}(?:[-–, ]+\d{1,3})*)\]/g));
});

test("V4 internal links resolve, and five hypotheses and eight stages are present", () => {
  for (const l of langs) {
    const ids = new Set(["cover", "fig-01"]);
    for (const part of doc[l].parts) { ids.add(part.id); for (const c of part.chapters) { ids.add(c.id); for (const b of c.blocks) { if (b.id) ids.add(b.id); if (b.type === "refs") b.items.forEach((item) => ids.add(`ref-${item.n}`)); } } }
    for (const n of [1, 2, 3, 4, 5]) assert.ok(ids.has(`hyp-${n}`));
    for (const n of ["i", "ii", "iii", "iv", "v", "vi", "vii", "omega"]) assert.ok(ids.has(`stage-${n}`));
    assert.equal([...ids].filter((id) => id.startsWith("ref-")).length, 110);
    const visit = (tokens) => tokens.forEach((t) => { if (t.c) visit(t.c); if (t.href?.startsWith("#")) assert.ok(ids.has(t.href.slice(1)), `${l}: ${t.href}`); });
    const walk = (v) => { if (typeof v === "string") visit(inline(v)); else if (v && typeof v === "object") Object.values(v).forEach(walk); };
    walk(blocks(l));
  }
});

test("V4 figures are complete, safe, and hardware concepts are marked", () => {
  const captions = JSON.parse(read(`${content}/figures.json`));
  assert.equal(Object.keys(captions).length, 33);
  for (const l of langs) {
    assert.equal(readdirSync(new URL(`../${figures}/${l}`, import.meta.url)).filter((f) => f.endsWith(".svg")).length, 33);
    for (let n = 1; n <= 33; n++) { assert.doesNotMatch(figure(l, n), /<script|onload=|<image|https?:\/\/(?!www\.w3\.org)/i); assert.ok(captions[n][l].length > 8); }
  }
  for (const n of [14, 22, 23, 24]) { assert.match(figure("en", n), /CONCEPTUAL ILLUSTRATION/i); assert.match(figure("zh", n), /概念示意图/); }
});

test("V4 keeps the boundaries on scope, WAOC and unproved claims", () => {
  const banned = new RegExp(["Global", "Infra"].join("\\s*"), "i");
  for (const l of langs) {
    assert.doesNotMatch(source[l], banned); assert.match(source[l], /ONE ORIGIN\. INFINITE INTELLIGENCE\./);
    for (let n = 1; n <= 33; n++) assert.doesNotMatch(figure(l, n), banned);
  }
  for (const f of readdirSync(new URL(`../${base}/docs`, import.meta.url))) assert.doesNotMatch(read(`${base}/docs/${f}`), banned);
  assert.match(source.en, /WAOC is not a product of OneAI Labs/); assert.match(source.zh, /WAOC 不是 OneAI Labs 的产品/);
  assert.match(source.en, /It is not a scientific law/); assert.match(source.en, /No OneAI Labs system has passed the Generation Test/);
});

test("the public evidence registry has 30 complete entries and no private commit", () => {
  const csv = read(`${base}/docs/technical-evidence-registry.csv`), md = read(`${base}/docs/TECHNICAL_EVIDENCE_REGISTRY.md`);
  assert.equal(new Set(csv.match(/TER-\d\d/g)).size, 30);
  // The Construction Twin repository is public, so its commit may be named. Any other commit would be a leak.
  const open = new Set(["d4a9e4683e7f5139ad694ae3a2963843c5c590e3"]);
  for (const text of [csv, md]) assert.deepEqual([...text.matchAll(/\b(?=[0-9a-f]*\d)(?=[0-9a-f]*[a-f])[0-9a-f]{7,40}\b/g)].map((m) => m[0]).filter((hash) => !open.has(hash)), []);
});

test("the website offers V4 and keeps V3 at its own address", () => {
  const edition = JSON.parse(read(`${content}/edition.json`)); assert.equal(edition.version, "4.0");
  for (const l of langs) { const url = new URL(`../public/whitepapers/${edition[l].file}`, import.meta.url); assert.ok(statSync(url).size > 1e6); assert.equal(readFileSync(url).subarray(0, 5).toString(), "%PDF-"); assert.ok(existsSync(new URL(`../public/vision/v4/og-${l}.png`, import.meta.url))); }
  assert.match(read("app/[locale]/vision/page.tsx"), /id="v4"/); assert.match(read("app/[locale]/vision/v3/page.tsx"), /id="v3"/);
  assert.match(read("lib/vision/load.ts"), /CURRENT: EditionId = "v4"/);
  assert.match(read("app/sitemap.ts"), /"\/vision\/v3"/);
});

test("the hypotheses shown on the evidence page are quoted from Appendix B", () => {
  const data = read("data/strategy/evidence.ts").split("export const hypotheses")[1];
  for (const l of langs) for (const item of blocks(l).filter((b) => b.type === "rq" && b.n.startsWith("H"))) {
    assert.ok(data.includes(`/vision#${item.id}`));
    for (const row of [2, 5]) assert.ok(data.includes(item.rows[row][1]), `${l} ${item.n} ${item.rows[row][0]}`);
  }
});
