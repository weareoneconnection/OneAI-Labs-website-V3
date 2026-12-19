import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => readFileSync(join(root, name), "utf8");
const registry = await import("../data/strategy/registry.ts");
const omega = await import("../data/strategy/omega.ts");
const onegpu = await import("../data/strategy/onegpu.ts");
const evidence = await import("../data/strategy/evidence.ts");
const ids = new Set(registry.systems.map((system) => system.id));
const engines = ["onemind", "onefield", "onegpu", "oneyi", "ai-recycle", "oneforge"];

function pairs(value, path = "", found = []) {
  if (Array.isArray(value)) value.forEach((item, i) => pairs(item, `${path}[${i}]`, found));
  else if (value && typeof value === "object") {
    if ("en" in value || "zh" in value) found.push([path, value]);
    for (const [key, item] of Object.entries(value)) if (key !== "en" && key !== "zh") pairs(item, `${path}.${key}`, found);
  }
  return found;
}

test("Ω data says the same in both languages, number for number", () => {
  const all = pairs({ omega, onegpu }); assert.ok(all.length > 100, String(all.length));
  const numbers = (text) => (text.replace(/,(?=\d{3})/g, "").match(/\d+\.\d+/g) ?? []).sort();
  for (const [path, value] of all) {
    for (const locale of ["en", "zh"]) assert.ok(typeof value[locale] === "string" && value[locale].trim(), `${path}.${locale}`);
    assert.deepEqual(numbers(value.en), numbers(value.zh), path);
  }
});

test("The architecture has exactly four levels, with the systems the company defines", () => {
  const level = (n) => registry.layers.filter((layer) => layer.level === n);
  assert.deepEqual(registry.layers.map((layer) => layer.level).filter(Boolean).sort(), [1, 2, 3, 4]);
  assert.deepEqual(level(1)[0].systems, ["theone"]);
  assert.deepEqual(level(2)[0].systems, engines);
  assert.deepEqual(level(3)[0].systems, ["oneai-core", "onemission", "oneclaw", "oneai-bot", "digital-human", "onehack"]);
  assert.deepEqual(level(4)[0].systems, ["onevideo", "construction", "oneai-trading", "future-industries"]);
  const placed = registry.layers.flatMap((layer) => layer.systems);
  assert.equal(new Set(placed).size, placed.length, "a system appears in one layer only");
  assert.ok(!registry.layers.find((layer) => layer.level && layer.systems.includes("verifier")), "verification crosses the layers");
});

test("Maturity never exceeds the published white paper, in either edition language", () => {
  const letters = { verified: "V", implemented: "I", research: "R", long: "L" };
  const names = { "Independent Verifier": "verifier" };
  for (const locale of ["EN", "ZH"]) {
    const paper = read(`content/vision/v4/ONEAI_LABS_VISION_WHITEPAPER_V4_${locale}.md`);
    const table = paper.slice(paper.lastIndexOf("{#appa}")).split("\n\n")[2];
    const rows = [...table.matchAll(/^\| \*\*(.+?)\*\* \|.*\| (\{[A-Z]\}(?: \{[A-Z]\})*) \|$/gm)];
    let checked = 0;
    for (const [, name, status] of rows) {
      const system = registry.systems.find((item) => item.id === names[name] || item.name.en === name);
      if (!system) continue;
      assert.ok(status.includes(`{${letters[system.maturity]}}`), `${name}: site ${system.maturity}, paper ${status}`); checked += 1;
    }
    assert.ok(checked >= 17, `${locale}: ${checked}`);
  }
});

test("Every star-map view is valid and draws only registered connections", () => {
  assert.deepEqual(omega.starViews.map((view) => view.id), [...omega.viewIds]);
  assert.deepEqual(new Set(omega.starViews[0].nodes.map((node) => node.id)), new Set(["theone", ...engines]));
  for (const view of omega.starViews) for (const node of view.nodes) {
    assert.ok(ids.has(node.id), node.id);
    assert.ok(node.x > 5 && node.x < 95 && node.y > 3 && node.y < 97, `${view.id}/${node.id}`);
  }
  const component = read("components/v8/LivingEcosystem.tsx");
  assert.doesNotMatch(component, /marker-end|arrowhead/);
  assert.doesNotMatch(component, /status: "|"verified"/, "the component holds no connection of its own");
});

test("Connections use four states, and a future system is never connected", () => {
  assert.deepEqual([...registry.connectionStatusIds], ["verified", "implemented", "planned", "conceptual"]);
  const seen = new Set();
  for (const item of registry.connections) {
    assert.ok(registry.connectionStatusIds.includes(item.status));
    assert.ok(!["long", "vision"].includes(registry.getSystem(item.from).maturity) && !["long", "vision"].includes(registry.getSystem(item.to).maturity));
    const key = `${item.from}>${item.to}`; assert.ok(!seen.has(key), key); seen.add(key);
  }
  for (const item of registry.connections.filter((entry) => entry.from === "onegpu" || entry.to === "onegpu")) assert.notEqual(item.status, "verified", "OneGPU has no verified integration");
});

test("Each listed system has one duty and one limit", () => {
  const all = [...registry.operating, ...omega.duties];
  assert.equal(new Set(all.map((item) => item.id)).size, all.length);
  for (const system of registry.systems.filter((item) => item.listed)) {
    const duty = all.find((item) => item.id === system.id);
    assert.ok(duty?.duty.en && duty.never.zh, system.id);
  }
});

test("Evidence records state their question, strength and acceptance, and claim no production or outside result", () => {
  for (const record of evidence.evidenceRecords) {
    assert.ok(record.question.en && record.question.zh, record.id);
    assert.ok(evidence.evidenceClassIds.includes(record.evidence), record.id);
    assert.ok(evidence.acceptanceIds.includes(record.acceptance), record.id);
    assert.ok(!["production", "independent"].includes(record.evidence), record.id);
  }
  const refused = evidence.evidenceRecords.filter((record) => record.kind === "negative");
  assert.ok(refused.length >= 5, "failed and refused work stays published");
  assert.ok(refused.some((record) => record.system === "oneyi"));
  assert.ok(evidence.evidenceRecords.some((record) => record.id === omega.recordedTask.evidence));
});

test("OneGPU modes stay apart, and no draft claims a GPU", () => {
  assert.deepEqual(onegpu.modes.map((mode) => mode.id), ["v112-exact", "v112-accurate", "v112-fast", "v111", "mlx-default", "mlx-fp32"]);
  for (const mode of onegpu.modes) {
    for (const field of ["speed", "accuracy", "context", "concurrency", "device", "cache", "statistics"]) assert.ok(mode[field].en && mode[field].zh, `${mode.id}.${field}`);
    if (mode.id.startsWith("mlx")) assert.equal(mode.state.maturity, undefined, "an outside library is not graded here");
  }
  for (const [id, over] of onegpu.accuracyTest.over) assert.ok(onegpu.modes.some((mode) => mode.id === id) && over <= onegpu.accuracyTest.points);
  assert.deepEqual(onegpu.drafts.map((draft) => draft.version), ["V113", "V114", "V115", "V116", "V117", "V118"]);
  const text = JSON.stringify(onegpu) + read("components/omega/OneGpuTracks.tsx");
  assert.doesNotMatch(text, /hardware verified|production accepted|硬件已验证|已通过生产验收/i);
  const last = onegpu.drafts.at(-1);
  assert.match(last.open.en, /No hardware has been verified/); assert.match(last.open.zh, /尚未验证任何硬件/);
  assert.match(text, /None is merged/); assert.match(text, /均未合并/);
});

test("Homepage scenes are numbered once each, and the recorded task is the only run shown", () => {
  const home = ["components/v7/DigitalFlagship.tsx", "components/v9/TheOneFlagship.tsx", "components/v9/V9ActionAndAtlas.tsx", "components/v8/ConnectedFuture.tsx"].map(read).join("\n");
  for (const pattern of [/"(\d\d[AB]?) \/ [A-Z]/g, /"(\d\d[AB]?) \/ [\u4e00-\u9fff]/g]) {
    const numbers = [...home.matchAll(pattern)].map((match) => match[1]);
    assert.equal(new Set(numbers).size, numbers.length, numbers.join());
    assert.ok(numbers.includes("07"));
  }
  const cards = read("components/v9/TheOneFlagship.tsx");
  assert.equal([...cards.matchAll(/basis:"recorded"/g)].length, 1);
  assert.match(cards, /not claims of live executions/);
  assert.match(cards, /Prior-release product screenshots/);
});
