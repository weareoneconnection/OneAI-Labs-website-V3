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
  for(const section of ["v7-arrival", "v7-field", "v81-ecosystem-home", "TheOneFlagship", "v7-research", "v7-ending"]) {
    assert.match(home, new RegExp(section));
  }
  assert.match(home, /aria-labelledby/);
  assert.match(home, /production integration/);
  assert.match(home, /生产集成/);
  assert.match(read("data/ecosystem.ts"), /OneGPU/);
  assert.match(read("data/ecosystem.ts"), /OneMind/);
  assert.match(home, /localePath\(locale/);
});

test("Architecture and research sources retain truthful status boundaries", () => {
  const source = read("data/v6-architecture.ts");
  const deep = read("components/v7/EditorialPages.tsx");
  for(const id of ["intelligence", "governance", "execution", "trust"]) assert.match(source,new RegExp('id: "' + id + '"'));
  assert.match(source, /OneGPU remains separate from TheOne and OneForge/);
  assert.match(deep, /layers\.filter/);
  assert.match(deep, /getSystem/);
  assert.match(deep, /researchEntries/);
  assert.match(deep, /boundary\[locale\]/);
  assert.match(read("data/ecosystem.ts"), /name:"OneAI Construction"/);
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
  assert.match(home, /TheOneFlagship/);
  assert.match(demo, /useState/);
  assert.match(demo, /aria-current/);
  assert.match(demo, /SIMULATED \/ NOT LIVE/);
  assert.match(demo, /No live execution/);
  assert.match(demo, /不会触发真实任务/);
});

test("V8.2 connected future precedes the compact corporate footer", () => {
  const home = read("components/v7/DigitalFlagship.tsx");
  const vision = read("components/v8/ConnectedFuture.tsx");
  const footer = read("components/layout/Footer.tsx");
  const css = read("app/v8-cinematic.css");
  assert.match(home, /<ConnectedFuture locale={locale} \/>/);
  for (const href of ["https://www.waoc.io/", "https://www.weareoneconnection.org/"]) assert.ok(vision.includes(href));
  assert.match(vision, /noopener noreferrer/);
  assert.match(vision, /Intelligence creates possibility/);
  assert.match(vision, /连接赋予方向/);
  assert.match(footer, /v82-signature-footer/);
  assert.doesNotMatch(footer, /v73-network-footer|v7-footer-lead/);
  assert.match(css, /\.v82-future-vision/);
});
test("V7.3 OneHack is discoverable, bilingual, and bounded to authorized security", () => {
  const page=read("app/[locale]/onehack/page.tsx")+read("data/dossiers.ts");
  const products=read("components/v7/EditorialPages.tsx");
  const nav=read("data/nav.ts");
  const sitemap=read("app/sitemap.ts");
  assert.match(page, /authorised assessment/i);
  assert.match(page, /never chooses its own targets/);
  assert.match(page, /授权边界/);
  assert.match(page, /pageMetadata/);
  assert.match(products, /productEntries/);
  assert.match(read("data/ecosystem.ts"), /name:"OneHack"/);
  assert.match(nav, /"\/onehack"/);
  assert.match(sitemap, /"\/onehack"/);
  assert.match(read("app/globals.css"), /dossier\.css/);
});

test("AI Recycle OS research page remains accessible through research navigation and sitemap", () => {
  const page = read("app/[locale]/ai-recycle/page.tsx") + read("data/dossiers.ts");
  const nav = read("data/nav.ts");
  const sitemap = read("app/sitemap.ts");
  assert.match(page, /pageMetadata\(locale, "\/ai-recycle"/);
  assert.match(page, /AI Recycle OS/);
  assert.match(page, /数字资产再生/);
  assert.match(page, /In research & development \/ reference platform/);
  assert.match(page, /静态检查不等于功能正确性验证/);
  assert.match(page, /OneForge、OneClaw/);
  // The repository is private, so a public link would return 404.
  assert.doesNotMatch(page, /github\.com/);
  assert.match(read("data/ecosystem.ts"), /AI Recycle OS/);
  assert.match(nav, /"\/ai-recycle"/);
  assert.match(sitemap, /"\/ai-recycle"/);
  assert.match(read("app/globals.css"), /dossier\.css/);
});

test("V8 is a single-source registry with explicit independent research boundaries", () => {
  const data=read("data/ecosystem.ts");
  const main=read("components/v7/DigitalFlagship.tsx");
  const deep=read("components/v7/EditorialPages.tsx");
  assert.match(data, /verifiedIntegrationEdges/);
  assert.match(data, /verifiedIntegrationEdges:[^=]+ = \[\]/);
  for (const name of ["OneAI Core","OneForge","TheOne","OneMission","OneClaw","OneField","OneVideo","OneYi","OneHack","AI Recycle OS","OneMind","OneGPU"]) assert.ok(data.includes(name), name);
  assert.match(data, /Not integrated into TheOne or OneForge/);
  assert.match(data, /Static cleanup is not autonomous AI repair/);
  assert.match(main, /LivingEcosystem/);
  assert.match(deep, /researchEntries/);
  assert.match(deep, /productEntries/);
});
test("V8 Atlas supports search, category filtering and per-node evidence boundaries", () => {
  const atlas=read("components/v8/IntelligenceAtlas.tsx");
  assert.match(atlas, /useState/);
  assert.match(atlas, /type="search"/);
  assert.match(atlas, /aria-pressed/);
  assert.match(atlas, /active\.boundary\[locale\]/);
  assert.match(atlas, /category === "all"/);
  assert.match(atlas, /does not imply technical integration/);
  assert.match(read("app/[locale]/ecosystem/page.tsx"), /IntelligenceAtlas/);
});
test("V8 research dossiers have independent bilingual routes and bounded factual claims", () => {
  const path="app/[locale]/research/[project]/page.tsx";
  const page=read(path)+read("data/dossiers.ts");
  for(const id of ["onemind","onegpu","onehack"]) assert.ok(page.includes(id));
  assert.match(page,/generateStaticParams/);
  assert.match(page,/独立认知收益/);
  assert.match(read("data/ecosystem.ts"),/未接入 TheOne/);
  assert.match(page,/授权范围/);
  assert.match(read("app/sitemap.ts"), /"\/research\/onemind"/);
  assert.match(read("app/sitemap.ts"), /"\/research\/onegpu"/);
  assert.match(read("app/sitemap.ts"), /"\/research\/onehack"/);
  assert.match(read("data/nav.ts"), /"\/ecosystem"/);
});

const starIds = (omega) => new Set(omega.starViews.flatMap((view) => view.nodes.map((node) => node.id)));

test("V8.1 homepage is a curated central constellation, not the full Atlas directory", async () => {
  const home=read("components/v7/DigitalFlagship.tsx");
  const living=read("components/v8/LivingEcosystem.tsx");
  const css=read("app/v8-living.css");
  assert.match(home,/LivingEcosystem/);
  assert.doesNotMatch(home,/IntelligenceAtlas/);
  assert.match(living,/v81-living-center/);
  assert.match(living,/OneAI/);
  const shown=starIds(await import("../data/strategy/omega.ts"));
  for (const id of ["onehack","ai-recycle","onefield","onemind","onegpu","oneyi"]) assert.ok(shown.has(id),id);
  assert.match(home,/starMap\(locale\)/);
  assert.match(living,/StarMap/);
  assert.match(living,/aria-pressed/);
  assert.match(living,/maturityLabel/);
  assert.match(living,/data-connection/);
  assert.match(home,/not a claim of production integration/);
  assert.match(home,/不代表已完成生产集成/);
  assert.match(css,/\.v81-living-center/);
  assert.match(css,/@media\(max-width:700px\)/);
  assert.match(css,/prefers-reduced-motion:reduce/);
});
test("V8.1 full Atlas stays on secondary page and offers constellation/list modes", () => {
  const atlas=read("components/v8/IntelligenceAtlas.tsx");
  const subpage=read("app/[locale]/ecosystem/page.tsx");
  const css=read("app/v8-living.css");
  assert.match(atlas,/view, setView/);
  assert.match(atlas,/Constellation/);
  assert.match(atlas,/Directory/);
  assert.match(atlas,/aria-pressed/);
  assert.match(atlas,/v81-atlas-map-/);
  assert.match(subpage,/IntelligenceAtlas/);
  assert.match(css,/\.v81-atlas-map-galaxy/);
  assert.match(css,/\.v81-atlas-map-directory/);
  assert.match(read("app/globals.css"),/v8-living\.css/);
});

test("V8.2 restores pearl floating system and introduces three distinct cinematic scenes", () => {
  const living = read("components/v8/LivingEcosystem.tsx");
  const home = read("components/v7/DigitalFlagship.tsx");
  const art = read("components/v8/CinematicArt.tsx");
  const styles = read("app/v8-cinematic.css");
  assert.doesNotMatch(living, /v81-living-orbit v81-living-orbit-a/);
  assert.match(living, /v82-ambient-mist/);
  assert.match(styles, /\.v81-living\{border:0;background:transparent/);
  assert.match(styles, /\.v81-living-orbit\{display:none/);
  assert.match(styles, /v82-float/);
  for(const name of ["CognitiveBloom","HorizonSculpture","ConnectedRibbon"]) assert.ok(art.includes(name), name);
  assert.match(home, /<CognitiveBloom/);
  assert.match(home, /<HorizonSculpture/);
  assert.match(home, /<ConnectedFuture/);
  assert.match(styles, /\.v7-research\{background:linear-gradient/);
  assert.match(styles, /\.v7-ending\{background:linear-gradient/);
  assert.match(styles, /prefers-reduced-motion:reduce/);
  assert.match(read("app/globals.css"), /v8-cinematic\.css/);
});

test("V8.3 has a viewport-gated responsive energy field without invented integrations", () => {
  const living = read("components/v8/LivingEcosystem.tsx");
  const field = read("components/v8/LivingEnergyField.tsx");
  const style = read("app/v8-energy.css");
  assert.match(living, /LivingEnergyField/);
  assert.match(living, /StarMap/);
  assert.match(living, /activeIndex/);
  assert.match(living, /aria-pressed/);
  assert.match(field, /requestAnimationFrame/);
  assert.match(field, /IntersectionObserver/);
  assert.match(field, /ResizeObserver/);
  assert.match(field, /prefers-reduced-motion: reduce/);
  assert.match(field, /Math\.min\(window\.devicePixelRatio \|\| 1, 1\.5\)/);
  assert.match(field, /cancelAnimationFrame/);
  assert.match(field, /aria-hidden="true"/);
  assert.match(field, /not a real service-connection line/);
  assert.match(style, /prefers-reduced-motion:reduce/);
  assert.match(style, /max-width:700px/);
  assert.match(read("app/globals.css"), /v8-energy\.css/);
});

test("AI Recycle OS is an in-development research project and not cataloged as a released product", () => {
  const registry=read("data/ecosystem.ts");
  const nav=read("data/nav.ts");
  const page=read("app/[locale]/ai-recycle/page.tsx")+read("data/dossiers.ts");
  const research=read("components/v7/EditorialPages.tsx");
  assert.match(registry, /id:"ai-recycle", name:"AI Recycle OS", category:"research", group:"frontier"/);
  assert.match(registry, /In research & development \/ reference platform/);
  assert.match(registry, /研发中 \/ 参考平台/);
  assert.match(registry, /export const researchEntries/);
  assert.match(registry, /export const productEntries/);
  assert.match(page, /In research & development/);
  assert.match(page, /正在研发 \/ 参考平台/);
  assert.match(nav, /Research & development/);
  assert.match(research, /researchEntries\.map/);
});

test("V8.4 stronger sculpture retains accessible, lightweight truthful ecosystem", () => {
  const field=read("components/v8/LivingEnergyField.tsx");
  const css=read("app/v8-sculpture.css");
  const registry=read("data/ecosystem.ts");
  const home=read("components/v8/LivingEcosystem.tsx");
  assert.match(field, /Five visible, unclosed currents/);
  assert.match(field, /Sparse glints concentrate light/);
  assert.match(field, /IntersectionObserver/);
  assert.match(field, /cancelAnimationFrame/);
  assert.match(field, /prefers-reduced-motion: reduce/);
  assert.match(field, /aria-hidden="true"/);
  assert.match(css, /\.v81-living-center/);
  assert.match(css, /\.v81-living-node/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /max-width:700px/);
  assert.match(read("app/globals.css"), /v8-sculpture\.css/);
  assert.match(home, /StarMap/);
  assert.match(registry, /id:"ai-recycle", name:"AI Recycle OS", category:"research"/);
  assert.match(registry, /verifiedIntegrationEdges/);
});

test("V8.4 ecosystem completion includes OneClaw, OneMission, OneAI Bot and Trading OS", async () => {
  const living=read("components/v8/LivingEcosystem.tsx");
  const registry=read("data/ecosystem.ts");
  const nav=read("data/nav.ts");
  const field=read("components/v8/LivingEnergyField.tsx");
  const style=read("app/v8-ecosystem-complete.css");
  const sitemap=read("app/sitemap.ts");
  const bot=read("app/[locale]/oneai-bot/page.tsx");
  const { starViews }=await import("../data/strategy/omega.ts");
  const items=starIds({ starViews });
  assert.ok(items.size>=16);
  for (const view of starViews) assert.equal(new Set(view.nodes.map(node=>node.id)).size,view.nodes.length,view.id);
  for (const id of ["oneclaw","onemission","oneai-bot","oneai-trading"]) assert.ok(items.has(id), id);
  for (const label of ["OneClaw","OneMission","OneAI Bot","OneAI Trading OS"]) assert.ok(registry.includes('name:"'+label+'"'),label);
  assert.match(registry,/id:"ai-recycle", name:"AI Recycle OS", category:"research"/);
  assert.match(living,/activeAngle/);
  assert.match(field,/angleRef\.current/);
  assert.doesNotMatch(field,/const directions = \[/);
  assert.match(field,/max-width: 1020px/);
  assert.match(style,/grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(style,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(read("app/globals.css"),/v8-ecosystem-complete\.css/);
  assert.match(nav,/href: "\/oneai-bot"/);
  assert.match(nav,/href: "\/trading"/);
  assert.match(nav,/href: "\/mission"/);
  assert.match(sitemap,/"\/oneai-bot"/);
  assert.match(bot,/Independent product development|独立产品研发中/);
});

test("V8.4 final release has a separate OneClaw page and correct metadata", () => {
  const registry=read("data/ecosystem.ts");
  const nav=read("data/nav.ts");
  const sitemap=read("app/sitemap.ts");
  const claw=read("app/[locale]/oneclaw/page.tsx");
  const home=read("components/v8/LivingEcosystem.tsx");
  const products=read("app/[locale]/products/page.tsx");
  assert.match(registry,/id:"oneclaw", name:"OneClaw", category:"platform", group:"execution", href:"\/oneclaw"/);
  assert.match(nav,/label: \{ en: "OneClaw", zh: "OneClaw" \}, href: "\/oneclaw"/);
  assert.match(sitemap,/"\/oneclaw"/);
  assert.match(claw,/pageMetadata\(locale,"\/oneclaw"/);
  assert.match(claw,/Action needs authority/);
  assert.match(claw,/行动必须有授权/);
  assert.match(claw,/href=\{localePath\(locale,"\/agent-os"\)\}/);
  assert.match(home,/String\(i\+1\)\.padStart\(2,"0"\)/);
  assert.doesNotMatch(home,/<small>0\{i\+1\}<\/small>/);
  assert.match(products,/OneAI Trading OS/);
  assert.match(products,/AI Recycle OS is an R&D project/);
});

test("V4.1 official monochrome identity uses approved SVG marks",()=>{
 const white=read("public/brand/oneai-v4.1-horizontal-white.svg");
 const black=read("public/brand/oneai-v4.1-horizontal-black.svg");
 const symbol=read("public/brand/oneai-v4.1-symbol-white.svg");
 const nav=read("components/layout/Navbar.tsx"), footer=read("components/layout/Footer.tsx");
 const icon=read("app/icon.tsx"), og=read("app/opengraph-image.tsx"), css=read("app/brand-identity.css");
 assert.match(white,/fill="#FFFFFF"/);assert.match(black,/fill="#000000"/);assert.match(symbol,/<svg/);
 assert.match(nav,/oneai-v4\.1-horizontal-white\.svg/);
 assert.match(footer,/oneai-v4\.1-horizontal-white\.svg/);
 assert.match(footer,/ONE ORIGIN\. INFINITE INTELLIGENCE\./);
 assert.equal(read("public/brand/oneai-v4.1-symbol-black.svg"), symbol.replaceAll("#FFFFFF","#000000"));
 assert.ok(footer.includes('href="https://x.com/WAOConnectOne"'));
 assert.ok(footer.includes('href="https://t.me/WAOCGlobalCommunity"'));
 assert.match(icon,/oneai-v4\.1-symbol-black\.svg/);
 assert.match(og,/oneai-v4\.1-symbol-white\.svg/);
 assert.match(css,/filter:brightness\(0\)/);
 assert.doesNotMatch(nav,/oneai-official-symbol-transparent\.webp/);
 assert.doesNotMatch(footer,/oneai-official-symbol-transparent\.webp/);
});


test("V9.0 intelligence made visible uses honest public evidence pathways",()=>{
 const home=read("components/v7/DigitalFlagship.tsx");
 const v9=read("components/v9/V9ActionAndAtlas.tsx");
 const css=read("app/v9.css");
 const styles=read("app/globals.css");
 assert.match(home,/V9ActionAndAtlas/);
 assert.match(home,/site.theOneWebsiteUrl/);
 assert.match(home,/localePath\(locale,"\/research"\)/);
 assert.match(read("components/v9/TheOneFlagship.tsx"),/not claims of live executions/);
 assert.match(v9,/ecosystemEntries/);
 assert.match(v9,/aria-pressed/);
 assert.match(read("components/v9/TheOneFlagship.tsx"),/\/evidence/);
 assert.match(css,/v9-project-grid/);
 assert.match(styles,/v9\.css/);
 assert.match(home,/ONEAI LABS/);
});


test("V9.2 replaces existing 03 surfaces with reusable product showcase",()=>{const home=read("components/v7/DigitalFlagship.tsx"), atlas=read("components/v9/V9ActionAndAtlas.tsx"), page=read("app/[locale]/theone/page.tsx"), flagship=read("components/v9/TheOneFlagship.tsx");assert.match(home,/TheOneFlagship locale/);assert.match(atlas,/TheOneActions locale/);assert.match(page,/TheOneFlagship locale/);assert.match(page,/TheOneActions locale/);assert.match(flagship,/Prior-release product screenshots/);assert.match(flagship,/Illustrative workflows/);assert.match(flagship,/aria-pressed/);assert.match(flagship,/aria-expanded/);assert.match(read("app/globals.css"),/v92\.css/);});

test("Research product pages keep the two languages in step and state their limits",async()=>{
 const {dossiers}=await import("../data/dossiers.ts");
 const shape=(value)=>Array.isArray(value)?value.map(shape):value&&typeof value==="object"?Object.fromEntries(Object.entries(value).map(([key,item])=>[key,["status","tone"].includes(key)?item:shape(item)])):typeof value;
 assert.deepEqual(Object.keys(dossiers),["onemind","onegpu","oneyi","oneforge","ai-recycle","onehack"]);
 for(const [id,copy] of Object.entries(dossiers)){
  assert.deepEqual(shape(copy.en),shape(copy.zh),id);
  for(const locale of ["en","zh"]) assert.ok(copy[locale].limits.items.length>=4,id);
 }
 assert.match(dossiers.onegpu.en.intro,/not a chip/);
 assert.match(dossiers.onegpu.zh.intro,/并不是芯片/);
 const numbers=(table)=>table.rows.map(row=>row.slice(1).map(cell=>cell.match(/[−+]?[\d.,]+[%×]?/)[0].replace(/,$/,"")));
 assert.deepEqual(numbers(dossiers.onegpu.en.evidence.table),numbers(dossiers.onegpu.zh.evidence.table));
});
