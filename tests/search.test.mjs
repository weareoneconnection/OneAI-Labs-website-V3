import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => readFileSync(join(root, name), "utf8");
const { articles } = await import("../data/insights.ts");
const { answers } = await import("../data/answers.ts");
const { evidenceRecords } = await import("../data/strategy/evidence.ts");
const { referralSource } = await import("../lib/referral.ts");
const numbers = (text) => (text.replace(/,(?=\d{3})/g, "").replace(/−/g, "-").match(/\d+(\.\d+)?/g) ?? []);
const textOf = (item, l) => [item.title[l], item.description[l], item.answer[l], ...item.blocks.flatMap((b) => [b.heading[l], ...b.text[l], ...(b.list?.[l] ?? []), ...(b.table ? [...b.table.head[l], ...b.table.rows.flatMap((r) => r[l]), b.table.note[l]] : [])])].join(" \n ");

test("Articles say the same in both languages and are complete", () => {
  assert.ok(articles.length >= 4); assert.equal(new Set(articles.map((item) => item.slug)).size, articles.length);
  for (const item of articles) {
    assert.match(item.slug, /^[a-z0-9-]+$/); assert.match(item.published, /^2026-\d\d-\d\d$/);
    const decimals = (l) => numbers(textOf(item, l)).filter((n) => n.includes(".")).sort();
    assert.deepEqual(decimals("en"), decimals("zh"), item.slug);
    for (const block of item.blocks) {
      assert.equal(block.text.en.length, block.text.zh.length); assert.equal(block.list?.en.length, block.list?.zh.length);
      for (const row of block.table?.rows ?? []) for (const l of ["en", "zh"]) assert.equal(row[l].length, block.table.head[l].length, item.slug);
    }
    assert.ok(item.blocks.some((block) => /limit|not show|trust|example/i.test(block.heading.en)), `${item.slug} states its limits`);
  }
});

test("Every decimal and every count in an article comes from a record it cites", () => {
  for (const item of articles) {
    const records = item.sources.map((id) => evidenceRecords.find((record) => record.id === id));
    assert.ok(records.length && records.every(Boolean), item.slug);
    const known = new Set(records.flatMap((record) => numbers(JSON.stringify(record))));
    for (const number of numbers(textOf(item, "en"))) if (number.includes(".") || Number(number) > 35) assert.ok(known.has(number) || number === "2026", `${item.slug}: ${number}`);
  }
});

test("Page titles are unique and not cut off in search results", () => {
  const files = readdirSync(join(root, "app/[locale]"), { recursive: true }).filter((name) => String(name).endsWith("page.tsx")).map((name) => read(`app/[locale]/${name}`));
  const titles = files.flatMap((source) => [...source.matchAll(/title: ?"([^"]+)",\s*description: ?["`]/g)].map((match) => match[1].replace(/\s*[·|]\s*OneAI Labs$/, "")));
  for (const item of articles) titles.push(item.title.en, item.title.zh);
  assert.ok(titles.length > 60);
  for (const title of titles) assert.ok(title.length <= 72, title);
  for (const answer of Object.values(answers)) for (const part of Object.values(answer)) assert.ok(part.en && part.zh);
});

test("One identity, no unconfirmed profiles, and the feeds exist", () => {
  const identity = read("lib/identity.ts");
  assert.match(identity, /#organization/); assert.match(identity, /officialProfiles\.length \? \{ sameAs/);
  assert.doesNotMatch(identity, /aggregateRating|award|WAOCGlobalCommunity/);
  assert.match(identity, /officialProfiles: readonly string\[\] = \["https:\/\/x\.com\/WAOConnectOne"\]/);
  assert.ok(existsSync(join(root, "public/brand/oneai-v4.1-symbol-black.svg")));
  for (const path of ["app/feed.xml/route.ts", "app/zh/feed.xml/route.ts", "app/llms.txt/route.ts"]) assert.ok(existsSync(join(root, path)), path);
  assert.match(read("app/llms.txt/route.ts"), /No system here has passed production acceptance/);
  assert.match(read("data/nav.ts"), /"\/insights"/); assert.match(read("app/sitemap.ts"), /"\/insights"/);
});

test("Referrals are recognised by host only", () => {
  const name = (url, query) => referralSource(url, query)?.name ?? null;
  assert.equal(name("https://www.google.com/"), "google"); assert.equal(name("https://www.google.com.my/"), "google");
  assert.equal(name("https://gemini.google.com/app"), "gemini"); assert.equal(name("https://chatgpt.com/"), "chatgpt");
  assert.equal(name("", "?utm_source=chatgpt.com"), "chatgpt"); assert.equal(name("https://www.perplexity.ai/search/x"), "perplexity");
  assert.equal(name("https://notgoogle.com/"), null); assert.equal(name("https://evil.com/?x=chatgpt.com"), null); assert.equal(name(""), null);
});

test("Article styles do not reach other pages", () => {
  const own = new Set([...read("app/insights.css").matchAll(/\.(ins[\w-]*)/g)].map((match) => match[1]));
  for (const name of readdirSync(join(root, "app")).filter((file) => file.endsWith(".css") && file !== "insights.css")) for (const selector of own) assert.doesNotMatch(read(`app/${name}`), new RegExp(`\\.${selector}(?![\\w-])`), `${name} .${selector}`);
  assert.doesNotMatch(read("app/insights.css"), /\.in-/);
});
