import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => readFileSync(join(root, name), "utf8");
const registry = await import("../data/strategy/registry.ts");
const evidence = await import("../data/strategy/evidence.ts");
const embodiment = await import("../data/strategy/embodiment.ts");
const cinema = await import("../data/strategy/cinema.ts");
const publications = await import("../data/strategy/publications.ts");
const { navigation, ...navModule } = await import("../data/nav.ts").then((module) => ({ navigation: Object.values(module).find(Array.isArray), ...module }));
const ids = new Set(registry.systems.map((system) => system.id));
const sources = { registry, evidence, embodiment, cinema, publications };

/** Every {en, zh} pair anywhere in the strategic data. */
function pairs(value, path = "", found = []) {
  if (Array.isArray(value)) value.forEach((item, i) => pairs(item, `${path}[${i}]`, found));
  else if (value && typeof value === "object") {
    if ("en" in value || "zh" in value) found.push([path, value]);
    for (const [key, item] of Object.entries(value)) if (key !== "en" && key !== "zh") pairs(item, `${path}.${key}`, found);
  }
  return found;
}

test("Every strategic text exists in both languages and carries the same numbers", () => {
  const all = pairs(sources); assert.ok(all.length > 250);
  const months = /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/;
  for (const [path, value] of all) {
    for (const locale of ["en", "zh"]) assert.ok(value[locale], `${path}.${locale}`);
    if (typeof value.en !== "string" || months.test(value.en)) continue;
    const numbers = (text) => (text.replace(/,(?=\d{3})/g, "").match(/\d+\.\d+/g) ?? []).sort();
    assert.deepEqual(numbers(value.en), numbers(value.zh), path);
  }
});

test("The registry is internally consistent", () => {
  assert.equal(ids.size, registry.systems.length);
  for (const layer of registry.layers) for (const id of layer.systems) assert.ok(ids.has(id), id);
  for (const item of registry.connections) { assert.ok(ids.has(item.from) && ids.has(item.to)); assert.ok(item.basis.en && item.carries.en); }
  for (const item of [...registry.operating, ...registry.targetLoop, ...registry.industries]) assert.ok(ids.has(item.id), item.id);
  for (const system of registry.systems) assert.ok(registry.maturityIds.includes(system.maturity), system.id);
  const catalogue = read("data/ecosystem.ts");
  for (const system of registry.systems.filter((item) => item.listed)) assert.ok(catalogue.includes(`id:"${system.id}"`), system.id);
});

test("Future systems are never presented as existing", () => {
  for (const id of ["onecomputer", "onechip", "onerobot", "onefactory"]) assert.equal(registry.getSystem(id).maturity, "long", id);
  assert.equal(registry.getSystem("waoc").maturity, "vision");
  const future = new Set(["onecomputer", "onechip", "onerobot", "onefactory", "waoc"]);
  for (const item of registry.connections) assert.ok(!future.has(item.from) && !future.has(item.to));
  for (const item of registry.connections.filter((entry) => entry.status === "verified")) assert.ok(registry.operating.some((entry) => entry.id === item.from));
  assert.match(read("app/[locale]/research/embodied-intelligence/page.tsx"), /is not robot control/);
  assert.match(read("app/[locale]/research/embodied-intelligence/page.tsx"), /不等于机器人控制/);
});

test("The atlas draws only registered connections", () => {
  const drawing = read("components/v10/OperatingArchitecture.tsx");
  const drawn = [...drawing.matchAll(/^ {2}"([a-z-]+)>([a-z-]+)": "M/gm)].map((match) => `${match[1]}>${match[2]}`);
  const known = new Set(registry.connections.map((item) => `${item.from}>${item.to}`));
  assert.ok(drawn.length >= 8);
  for (const edge of drawn) assert.ok(known.has(edge), edge);
});

test("Research records are complete and admit what is missing", () => {
  const records = evidence.evidenceRecords;
  assert.equal(new Set(records.map((record) => record.id)).size, records.length);
  for (const record of records) {
    assert.ok(ids.has(record.system), record.id);
    assert.ok(record.limitations.en && record.method.en && record.reproducibility.en, record.id);
    assert.ok(record.date === null || /^2026-\d\d(-\d\d)?$/.test(record.date), record.id);
    assert.equal(Boolean(record.commit), Boolean(record.artifact), record.id);
  }
  for (const system of ["onegpu", "oneyi", "onemind", "oneforge", "ai-recycle", "theone"]) assert.ok(records.some((record) => record.system === system), system);
  assert.ok(records.filter((record) => record.kind === "negative").length >= 6);
  const page = read("app/[locale]/research/evidence/page.tsx") + read("components/v10/EvidenceCenter.tsx");
  assert.match(page, /No outside party has repeated any of them/); assert.match(page, /尚无外部人员复现/);
  assert.doesNotMatch(page, /doi\.org|arxiv/i);
});

test("No private repository, commit or excluded project is published", () => {
  const files = ["data", "components", "app", "lib", "docs/v10"].flatMap((folder) => existsSync(join(root, folder)) ? readdirSync(join(root, folder), { recursive: true }).map((name) => join(folder, name)) : []).filter((name) => /\.(tsx?|md|css)$/.test(name));
  const allowedSha = "d4a9e4683e7f5139ad694ae3a2963843c5c590e3";
  for (const name of files) {
    const text = read(name);
    assert.doesNotMatch(text, /GlobalInfra/i, name);
    for (const [, repo] of text.matchAll(/github\.com\/weareoneconnection\/([\w-]+)/gi)) assert.ok(["oneaiconstractiontwin", "oneaiconstruction", "OneAI-Labs-website-V3"].includes(repo), `${name}: ${repo}`);
    if (name.startsWith("data")) for (const [sha] of text.matchAll(/\b[0-9a-f]{40}\b/g)) assert.equal(sha, allowedSha, name);
  }
});

test("Version 4.0 is current and Version 3.0 is archived byte for byte", () => {
  const { current, previous } = publications;
  assert.equal(current.version, "4.0"); assert.deepEqual(previous.map((item) => [item.version, item.path]), [["3.0", "/vision/v3"]]);
  for (const [item, path] of [[current, "content/vision/v4/edition.json"], [previous[0], "content/vision/edition.json"]]) {
    const edition = JSON.parse(read(path)); assert.equal(item.version, edition.version); assert.equal(item.date, edition.date);
    for (const locale of ["en", "zh"]) { assert.equal(item.files[locale], edition[locale].file); assert.ok(item.title[locale].endsWith(edition[locale].subtitle)); }
  }
  const expected = { en: "6c18a2d55019b60fe31c6cf2003c241f1e5988b0465b49ec7f39605d57fc6d5f", zh: "501f7ddb5085e21b0e7f8674b688daf6ccea76070c76cee994b503a23317990c" };
  for (const locale of ["en", "zh"]) assert.equal(createHash("sha256").update(readFileSync(join(root, "public/whitepapers", previous[0].files[locale]))).digest("hex"), expected[locale]);
});

test("Navigation, sitemap and routes agree", () => {
  const sitemap = read("app/sitemap.ts"), dynamic = read("app/[locale]/research/[project]/page.tsx");
  const groups = Object.fromEntries(navigation.map((item) => [item.label.en, (item.items ?? []).map((entry) => entry.label.en)]));
  assert.deepEqual(Object.keys(groups), ["Discover", "Technology", "Research", "Products", "Developers", "Company"]);
  assert.deepEqual(groups.Research, ["Research frontiers", "OneMind", "OneGPU", "OneYi", "AI Recycle OS", "OneHack research", "Embodied intelligence", "Research evidence center", "Articles"]);
  for (const item of navigation.flatMap((entry) => entry.items ?? [entry])) {
    if (!item.href || item.href.startsWith("http")) continue;
    const path = item.href.split("#")[0]; if (path === "/") continue;
    assert.ok(sitemap.includes(`"${path}"`), `sitemap ${path}`);
    const slug = path.replace("/research/", "");
    assert.ok(existsSync(join(root, "app/[locale]", path, "page.tsx")) || dynamic.includes(`"${slug}"`), path);
  }
  assert.ok(navModule);
});

test("OneVideo positioning separates what works from what is planned", () => {
  assert.equal(cinema.departments.length, 11);
  assert.ok(cinema.departments.some((item) => item.maturity === "planned") && cinema.departments.some((item) => item.maturity === "implemented"));
  const page = read("app/[locale]/video/page.tsx");
  assert.match(page, /AI-Native Cinematic Production Platform/); assert.match(page, /AI 原生影视制作平台/);
  assert.match(page, /has not been tested or accepted/);
  for (const name of ["app/[locale]/video/page.tsx", "data/products.ts", "data/ecosystem.ts"]) assert.doesNotMatch(read(name), /Short-Drama Operating System|短剧操作系统/i, name);
});

test("The OneYi teaching search is bounded, repeatable and labelled", async () => {
  const demo = await import("../lib/oneyi-demo.ts");
  for (const seed of [1, 9, 23]) {
    const field = demo.landscape(seed), a = demo.search(field.cost, 28, seed), b = demo.search(field.cost, 28, seed);
    assert.deepEqual(a, b); assert.equal(new Set(a.map((step) => step.state)).size, 28);
    assert.equal(field.cost[field.best], 0);
  }
  const figure = read("components/v10/OneYiField.tsx");
  assert.match(figure, /not OneYi results/); assert.match(figure, /不是 OneYi 的结果/);
  assert.match(read("data/dossiers.ts"), /classic is not offered as proof/);
});

test("Security headers include a content policy and keep the earlier ones", () => {
  const config = read("next.config.ts");
  for (const value of ["Content-Security-Policy", "frame-ancestors 'none'", "object-src 'none'", "X-Content-Type-Options", "Referrer-Policy", "X-Frame-Options", "Permissions-Policy"]) assert.ok(config.includes(value), value);
});
