import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (name) => readFileSync(new URL("../" + name, import.meta.url), "utf8");

test("V6 homepage focuses on flagship architecture", () => {
  const homepage = read("app/[locale]/page.tsx");
  assert.match(homepage, /FlagshipHero/);
  assert.match(homepage, /EditorialDestinations/);
  for (const old of ["AgentMissionDemo", "EntryLanes", "ProofStripSection", "PricingSection", "TheOneSection", "DeveloperSection"]) {
    assert.doesNotMatch(homepage, new RegExp(old));
  }
  assert.ok(homepage.length < 3000);
});

test("Architecture uses four bilingual, accessible and scoped layers", () => {
  const data = read("data/v6-architecture.ts");
  const explorer = read("components/v6/ArchitectureExplorer.tsx");
  for (const layer of ['id: "intelligence"', 'id: "governance"', 'id: "execution"', 'id: "trust"']) {
    assert.ok(data.includes(layer), layer);
  }
  assert.match(data, /OneMind · research interface/);
  assert.match(data, /not a live production cognition claim/);
  assert.match(data, /Memory & proof/);
  assert.match(explorer, /aria-selected/);
  assert.match(explorer, /role="tablist"/);
  assert.match(explorer, /role="tabpanel"/);
  assert.match(explorer, /aria-labelledby/);
  assert.match(explorer, /type="button"/);
  assert.match(explorer, /localePath\(locale, selected\.detailHref\)/);
});

test("Deep pages disclose architecture and research status", () => {
  const deep = read("components/v6/ArchitectureDeepDive.tsx");
  const platform = read("app/[locale]/platform/page.tsx");
  const research = read("app/[locale]/research/page.tsx");
  assert.match(deep, /<details/);
  assert.match(deep, /<summary/);
  assert.match(platform, /ArchitectureDeepDive/);
  assert.match(research, /researchTracks/);
  assert.match(research, /boundary/);
  assert.doesNotMatch(research, /<main(\s|>)/);
  assert.match(read("data/v6-architecture.ts"), /OneGPU remains separate from TheOne and OneForge/);
});

test("Five navigation destinations preserve essential entrypoints", () => {
  const nav = read("data/nav.ts");
  for (const label of ["Platform", "Products", "Research", "Developers", "Company"]) {
    assert.ok(nav.includes('en: "' + label + '"'));
  }
  for (const route of ["/platform", "/products", "/research", "/developers", "/company", "/pricing", "/pilot"]) {
    assert.ok(nav.includes('"' + route + '"'), route + " must remain reachable");
  }
  assert.match(read("app/sitemap.ts"), /"\/research"/);
  assert.match(read("components/layout/Footer.tsx"), /"\/research"/);
});

test("OneMind is Preview and research claims are gated", () => {
  const products = read("data/products.ts");
  const labs = products.indexOf('name: "OneMind"');
  assert.ok(labs >= 0);
  const snippet = products.slice(labs, labs + 650);
  assert.match(snippet, /stage: "Preview"/);
  assert.match(snippet, /role: "labs"/);
  assert.match(products, /live interoperability requires separate validation/);
  assert.match(read("docs/COMPANY_REFERENCE.md"), /real staging credentials/);
});

test("Localization, SEO, consent and responsive baseline stay present", () => {
  const hero = read("components/v6/FlagshipHero.tsx");
  const css = read("app/v6.css");
  assert.match(hero, /headlineFirst/);
  assert.match(hero, /构建智能/);
  assert.match(hero, /Intelligence/);
  assert.match(css, /@media \(max-width: 700px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(read("app/globals.css"), /@import "\.\/v6\.css"/);
  assert.match(read("app/[locale]/layout.tsx"), /languages:/);
  assert.match(read("components/forms/ContactForm.tsx"), /privacy_consent/);
});
