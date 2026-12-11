import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (name) => readFileSync(new URL("../" + name, import.meta.url), "utf8");

test("V7 routes render bilingual flagship and three editorial pages", () => {
  const home = read("app/[locale]/page.tsx");
  const tech = read("app/[locale]/platform/page.tsx");
  const research = read("app/[locale]/research/page.tsx");
  const products = read("app/[locale]/products/page.tsx");
  assert.match(home, /DigitalFlagship/);
  assert.match(tech, /TechnologyEditorial/);
  assert.match(research, /ResearchEditorial/);
  assert.match(products, /ProductsEditorial/);
  assert.doesNotMatch(home, /FlagshipHero|EditorialDestinations/);
});

test("V7 homepage has semantic headings, accessible link destinations and maturity disclosure", () => {
  const home = read("components/v7/DigitalFlagship.tsx");
  for(const section of ["v7-arrival", "v7-field", "v7-ecosystem", "v7-experience", "v7-research", "v7-ending"]) {
    assert.match(home, new RegExp(section));
  }
  assert.match(home, /aria-labelledby/);
  assert.match(home, /production integration/);
  assert.match(home, /生产集成/);
  assert.match(home, /OneGPU/);
  assert.match(home, /OneMind/);
  assert.match(home, /localePath\(locale/);
});

test("Architecture and research sources retain truthful status boundaries", () => {
  const source = read("data/v6-architecture.ts");
  const deep = read("components/v7/EditorialPages.tsx");
  for(const id of ["intelligence", "governance", "execution", "trust"]) assert.match(source,new RegExp('id: "' + id + '"'));
  assert.match(source, /OneGPU remains separate from TheOne and OneForge/);
  assert.match(deep, /architecturePillars/);
  assert.match(deep, /researchTracks/);
  assert.match(deep, /boundary\[locale\]/);
  assert.match(deep, /OneAI Construction/);
});

test("Six navigation destinations retain essential routes and internationalization", () => {
  const nav = read("data/nav.ts");
  for(const label of ["Discover","Technology","Research","Products","Developers","Company"]) assert.ok(nav.includes('en: "' + label + '"'));
  for(const href of ["/platform","/products","/research","/developers","/company","/pricing","/pilot"]) assert.ok(nav.includes('"' + href + '"'));
  const header = read("components/layout/Navbar.tsx");
  assert.match(header, /aria-expanded/);
  assert.match(header, /usePathname/);
  assert.match(header, /localePath/);
  assert.match(header, /Escape/);
});

test("V7 styles are scoped, responsive and reduced-motion safe", () => {
  const css = read("app/v7.css") + read("app/v7-deep.css");
  assert.match(css, /\.v7-home/);
  assert.match(css, /\.v7-deep-page/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /@media\(max-width:700px\)/);
  const imports = read("app/globals.css");
  assert.match(imports, /v7\.css/);
  assert.match(imports, /v7-deep\.css/);
  assert.match(read("app/[locale]/layout.tsx"), /languages:/);
  assert.match(read("components/forms/ContactForm.tsx"), /privacy_consent/);
});

test("Legacy V6 product maturity and evidence guardrails remain available", () => {
  const products = read("data/products.ts");
  const labs = products.indexOf('name: "OneMind"');
  assert.ok(labs >= 0);
  assert.match(products.slice(labs,labs+650),/stage: "Preview"/);
  assert.match(products, /live interoperability requires separate validation/);
  assert.match(read("docs/COMPANY_REFERENCE.md"),/real staging credentials/);
  assert.match(read("app/sitemap.ts"), /"\/research"/);
});

test("V7 trust/evidence preserve claims while adding editorial access", () => {
  const trust = read("app/[locale]/trust/page.tsx");
  const evidence = read("app/[locale]/evidence/page.tsx");
  assert.match(trust, /v7-trust-page/);
  assert.match(trust, /SOC 2: not currently certified/);
  assert.match(trust, /ISO 27001: not currently certified/);
  assert.match(evidence, /v7-evidence-hero/);
  assert.match(evidence, /getEvidenceSummary/);
  assert.match(evidence, /evidence\.live/);
});

test("V7 conceptual task demo is interactive and clearly not live", () => {
  const home = read("components/v7/DigitalFlagship.tsx");
  const demo = read("components/v7/WorkflowWalkthrough.tsx");
  assert.match(home, /WorkflowWalkthrough/);
  assert.match(demo, /useState/);
  assert.match(demo, /aria-current/);
  assert.match(demo, /SIMULATED \/ NOT LIVE/);
  assert.match(demo, /No live execution/);
  assert.match(demo, /不会触发真实任务/);
});

test("V7.1 global footer links to both connected-world websites", () => {
  const footer = read("components/layout/Footer.tsx");
  const style = read("app/v7-footer.css");
  for (const href of ["https://www.waoc.io/", "https://www.weareoneconnection.org/"]) {
    assert.ok(footer.includes(href), href);
  }
  assert.match(footer, /v73-network-footer/);
  assert.match(footer, /noopener noreferrer/);
  assert.match(footer, /Intelligence, in connection/);
  assert.match(footer, /智能之外，连接世界/);
  assert.match(style, /@media\(max-width:550px\)/);
});

test("V7.3 OneHack is discoverable, bilingual, and bounded to authorized security", () => {
  const page=read("app/[locale]/onehack/page.tsx");
  const products=read("components/v7/EditorialPages.tsx");
  const nav=read("data/nav.ts");
  const sitemap=read("app/sitemap.ts");
  assert.match(page, /authorized assessment/i);
  assert.match(page, /授权边界/);
  assert.match(page, /Research principles/);
  assert.match(page, /pageMetadata/);
  assert.match(products, /OneHack/);
  assert.match(nav, /"\/onehack"/);
  assert.match(sitemap, /"\/onehack"/);
  assert.match(read("app/globals.css"), /v7-onehack\.css/);
});

test("V7.4 AI Recycle OS is accessible in product catalog, navigation and sitemap", () => {
  const page = read("app/[locale]/ai-recycle/page.tsx");
  const catalog = read("components/v7/EditorialPages.tsx");
  const nav = read("data/nav.ts");
  const sitemap = read("app/sitemap.ts");
  assert.match(page, /pageMetadata\(locale, "\/ai-recycle"/);
  assert.match(page, /AI Recycle OS/);
  assert.match(page, /数字资产再生/);
  assert.match(page, /R&D \/ REFERENCE PLATFORM/);
  assert.match(page, /静态检查不等于功能正确性验证/);
  assert.match(page, /OneForge、OneClaw/);
  assert.match(page, /github\.com\/weareoneconnection\/airecycle/);
  assert.match(catalog, /AI Recycle OS/);
  assert.match(nav, /"\/ai-recycle"/);
  assert.match(sitemap, /"\/ai-recycle"/);
  assert.match(read("app/globals.css"), /v7-ai-recycle\.css/);
});
