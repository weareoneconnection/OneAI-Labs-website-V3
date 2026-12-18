// Builds the A4 editions from the same manuscripts the website renders.
// usage: [EDITION=v4] node build-pdf.mjs [en|zh] [--fit]
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core"; import { PDFDocument, PDFName, PDFDict, PDFArray, PDFRef } from "pdf-lib";
import { parseManuscript, inline, plain, STATUS } from "../lib/vision/parse.mjs"; import { chromePath } from "./chrome.mjs"; import { kit } from "./figures/kit.mjs"; import { omegaStrands } from "./figures/a.mjs"; import { r1 } from "./figures/kit.mjs"; import { P as paths, V4, readEdition, manuscript } from "./edition.mjs";
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, "..");
const ed = readEdition(), figs = JSON.parse(fs.readFileSync(paths.captions, "utf8"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const svgFile = (lang, n) => fs.readFileSync(path.join(paths.figures, lang, `fig-${String(n).padStart(2, "0")}.svg`), "utf8").replace(/font-weight="(550|650)"/g, (_, w) => `font-weight="${w === "550" ? 500 : 600}"`).replace(/id="(a[bkmf]|t)"/g, `id="$1${n}"`).replace(/aria-labelledby="t"/, `aria-labelledby="t${n}"`).replace(/url\(#(a[bkmf])\)/g, `url(#$1${n})`);
function art({ n = 66, seed = 11, w = 900, h = 600, cx = 440, cy = 290, R = 210, sw = 1, dim = 1 } = {}) { const k = kit("dark"); let s = ""; omegaStrands({ cx, cy, R, n, seed }).forEach((o, i) => { const key = i % 11 === 5; s += k.path(o.d, { stroke: key ? "#7ea4ff" : "#c9d7f5", sw: (key ? 1.1 : 0.5) * sw, op: r1((key ? 0.95 : 0.25 + 0.4 * o.rand) * dim * 100) / 100 }) + k.circ(o.end[0], o.end[1], key ? 2.4 : 1.1, { fill: key ? "#7ea4ff" : "#c9d7f5", stroke: "none", op: dim }); if (i === 0) s += k.circ(...o.origin, 4, { fill: "#fff", stroke: "none" }) + k.circ(...o.origin, 11, { stroke: "#7ea4ff", sw: 0.8 }); }); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" aria-hidden="true">${s}</svg>`; }
const UI = { en: { contents: "Contents", figures: "Figures", figure: "Figure", table: "Table", part: "Part", front: "Opening", app: "Appendices", sep: "\u2003", doc: `Vision White Paper V${ed.version}` }, zh: { contents: "目录", figures: "图谱", figure: "图", table: "表", part: "第", front: "卷首", app: "附录", sep: "　", doc: `终极愿景白皮书 V${ed.version}` } };
const layoutFile = paths.layout; const layout = fs.existsSync(layoutFile) ? JSON.parse(fs.readFileSync(layoutFile)) : {};
// Defer the figure of a chapter by n blocks so that text fills the page before it.
function shiftFigures(c, n) { if (!n) return c; const b = [...c.blocks]; for (let i = b.length - 1; i >= 0; i--) if (b[i].type === "figure") { let j = i + n; if (j >= b.length || b.slice(i + 1, j + 1).some((x) => x.type === "figure")) return null; if (b[j].type === "h3") return null; const [f] = b.splice(i, 1); b.splice(j, 0, f); } return { ...c, blocks: b }; }
function html(lang, doc, pages) {
  const u = UI[lang], e = ed[lang], zh = lang === "zh", pg = (id) => pages?.[id] ?? "00";
  const I = (t) => inline(t).map(function f(x) { if (x.t === "text") return esc(x.v); if (x.t === "b") return `<strong>${x.c.map(f).join("")}</strong>`; if (x.t === "i") return `<em>${x.c.map(f).join("")}</em>`; if (x.t === "status") return `<span class="st ${x.v}"><i></i>${STATUS[x.v][lang]}</span>`; return `<a class="${x.t}" href="${esc(x.href)}">${esc(x.v)}</a>`; }).join("").replace(/((?:[\x21-\x3b\x3d\x3f-\u2fff]{1,14}|[\u3000-\uffff]{0,2})) (<span class="st .*?<\/span>)([.,;:)，。；：）]*)/g, (_, a, b, c) => `<span class="nb">${a}&nbsp;${b}${c}</span>`).replace(/(<\/i>[^<]*<\/span>)([，。；：）]+)/g, "$1&NoBreak;$2");
  const P = (ls) => ls.map((l) => `<p>${I(l)}</p>`).join("");
  const block = (b, ch) => {
    switch (b.type) {
      case "p": return `<p>${I(b.text)}</p>`;
      case "h3": return `<h3 id="${b.id}">${I(b.text)}</h3>`;
      case "ul": return `<ul>${b.items.map((x) => `<li>${I(x)}</li>`).join("")}</ul>`;
      case "ol": return `<ol class="l">${b.items.map((x) => `<li>${I(x)}</li>`).join("")}</ol>`;
      case "table": return `<div class="tb${b.head.length >= 6 ? " wide" : ""}"${b.id ? ` id="${b.id}"` : ""}>${b.number ? `<p class="cap">${u.table} ${b.number}</p>` : ""}<table><thead><tr>${b.head.map((c) => `<th>${I(c)}</th>`).join("")}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${I(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      case "figure": { const f = figs[b.n]; return `<figure class="${f.dark ? "dark" : ""}">${svgFile(lang, b.n)}<figcaption id="${b.id}"><b>${u.figure} ${b.n}</b>${esc(f[lang])}</figcaption></figure>`; }
      case "rq": return `<section class="rq" id="${b.id}"><h4><span>${b.n}</span>${I(b.question)}</h4><dl>${b.rows.map(([a, c]) => `<dt>${esc(a)}</dt><dd>${I(c)}</dd>`).join("")}</dl></section>`;
      case "refs": return `<div class="refs">${b.items.map((r) => `<p id="ref-${r.n}"><span class="n">${r.n}</span>${I(r.text)}</p>`).join("")}</div>`;
      default: return `<div class="${b.type}">${P(b.lines)}</div>`;
    }
  };
  const num = (c) => c.label?.match(/[\dA-H]+(?=\s*章|$)/)?.[0] ?? "";
  const crops = { "part-i": [-30, -10, 1], "part-ii": [-190, -20, 1], "part-iii": [-52, -104, 1], "part-iv": [-182, -88, 1], "part-v": [-215, -40, 1], "part-vi": [-105, -5, 1], appendices: [-130, 20, 1] };
  const css = []; const mb = (name, left) => `@page ${name}{size:A4;margin:27mm 17mm 24mm 17mm;@top-left{content:"${left.replace(/"/g, "”")}";font:400 7.8pt "Inter","Noto Sans SC";color:#8a96a8;vertical-align:bottom;padding:0 0 7mm 14mm;white-space:nowrap}@top-right{content:"OneAI Labs Ω";font:400 7.8pt "Inter";color:#8a96a8;vertical-align:bottom;padding:0 14mm 7mm 0;white-space:nowrap}@bottom-left{content:"${u.doc}";font:400 7.8pt "Inter","Noto Sans SC";color:#8a96a8;vertical-align:top;padding:8mm 0 0 14mm;white-space:nowrap}@bottom-right{content:counter(page);font:500 8.4pt "Inter";color:#0b1020;vertical-align:top;padding:8mm 14mm 0 0}}`;
  let body = "", toc = "";
  for (const p of doc.parts) {
    const label = p.numeral ? (zh ? `第${{ I: "一", II: "二", III: "三", IV: "四", V: "五", VI: "六" }[p.numeral]}篇` : `Part ${p.numeral}`) : p.id === "front" ? u.front : u.app;
    const title = p.title ? (zh ? p.title : p.title.replace(/\w+/g, (w) => w[0] + w.slice(1).toLowerCase())) : label;
    toc += `<div class="pt"><span>${p.title ? `${label}${zh ? "　" : "\u2003"}${title}` : label}</span></div>` + p.chapters.map((c) => `<a class="row" href="#${c.id}"><span class="n">${num(c)}</span><span class="x">${esc(c.title)}</span><span class="p">${pg(c.id)}</span></a>`).join("");
    if (p.id !== "front") { const [x, y] = crops[p.id]; body += `<section class="full part${p.id === "appendices" ? " app" : ""}" id="${p.id}"><div class="art">${art({ n: 90, seed: 11 + p.id.length, sw: 0.55, dim: 0.9 }).replace("<svg ", `<svg style="left:${x}mm;top:${y}mm" `)}</div><div class="shade"></div><div class="num">${p.title ? label : ""}</div><h1>${title}</h1><p class="epi">${I(p.epigraph)}</p><ol>${p.chapters.map((c) => `<li><span>${num(c)}</span><a href="#${c.id}">${esc(c.title)}</a><span class="p">${pg(c.id)}</span></li>`).join("")}</ol></section>`; }
    for (const c0 of p.chapters) { const plan = layout[lang]?.[c0.id] ?? {}, c = shiftFigures(c0, plan.s ?? 0); css.push(mb(c.id, c.label ? `${c.label}${u.sep}${c.title}` : c.title)); body += `<section class="ch" id="${c.id}" style="page:${c.id};--k:${plan.k ?? 1};--f:${plan.f ?? 1}"><header>${c.label ? `<p class="lab">${c.label}</p>` : ""}<h2>${esc(c.title)}</h2></header>${c.blocks.map((b) => block(b, c)).join("\n")}</section>`; }
  }
  const front = doc.parts[0]; const figList = Object.entries(figs).map(([n, f]) => `<a class="row" href="#${n === "1" ? "cover" : `fig-${String(n).padStart(2, "0")}`}"><span class="n">${n}</span><span class="x">${esc(f[lang])}</span><span class="p">${n === "1" ? 1 : pg(`fig-${String(n).padStart(2, "0")}`)}</span></a>`).join("");
  const logo = fs.readFileSync(path.join(root, "public/brand/oneai-v4.1-horizontal-white.svg"), "utf8");
  const cover = `<section class="full cover" id="cover" style="break-before:auto"><div class="logo">${logo.replace(/width="2400" height="560"/, 'width="100%"')}</div><div class="art">${art({ n: 110, sw: 0.75 })}</div><div class="kind">${e.kind}</div><h1>${e.title}</h1><p class="sub">${e.subtitle}</p><p class="line">${e.line}</p><p class="ver">${zh ? "版本" : "Version"} ${ed.version}${zh ? "　" : "\u2003"}${e.dateLabel}</p></section>`;
  const col = zh ? `<h2>OneAI Labs Ω — 终极愿景白皮书 V${ed.version}：${e.subtitle}</h2><dl><dt>版本</dt><dd>${ed.version}，中文版</dd><dt>${V4 ? "完成日期" : "日期"}</dt><dd>${e.dateLabel}</dd><dt>出版方</dt><dd>ONEAI LABS SDN. BHD.<br>马来西亚公司注册号 202601020394 (1682491-W)</dd>${V4 ? "<dt>网站</dt><dd>www.oneailabs.ai<br>www.weareoneconnection.org</dd>" : "<dt>网络版</dt><dd>www.oneailabs.ai/zh/vision</dd>"}<dt>联系</dt><dd>info@oneailabs.ai</dd></dl><p>建议引用：OneAI Labs（2026）。《OneAI Labs Ω — 终极愿景白皮书 V${ed.version}：${e.subtitle}》。ONEAI LABS SDN. BHD.</p><p>© 2026 ONEAI LABS SDN. BHD. 保留所有权利。在注明来源且不作更改的前提下，可以为评论、教学与研究目的引用本文片段。文中提及的第三方名称与商标归各自所有者所有，提及并不表示合作或认可。</p><p>英文版与中文版同时发布。如有差异，请来信告知，我们将在下一版中更正。</p>` : `<h2>OneAI Labs Ω — Ultimate Vision White Paper V${ed.version}: ${e.subtitle}</h2><dl><dt>Version</dt><dd>${ed.version}, English edition</dd><dt>${V4 ? "Date completed" : "Date"}</dt><dd>${e.dateLabel}</dd><dt>Publisher</dt><dd>ONEAI LABS SDN. BHD.<br>Malaysian company no. 202601020394 (1682491-W)</dd>${V4 ? "<dt>Websites</dt><dd>www.oneailabs.ai<br>www.weareoneconnection.org</dd>" : "<dt>Web edition</dt><dd>www.oneailabs.ai/vision</dd>"}<dt>Contact</dt><dd>info@oneailabs.ai</dd></dl><p>Suggested citation: OneAI Labs (2026). OneAI Labs Ω — Ultimate Vision White Paper V${ed.version}: ${e.subtitle}. ONEAI LABS SDN. BHD.</p><p>© 2026 ONEAI LABS SDN. BHD. All rights reserved. Passages may be quoted for comment, teaching and research, unaltered and with attribution. Third-party names and trademarks belong to their owners, and mention of them implies neither partnership nor endorsement.</p><p>The English and Chinese editions are published together. Please report any difference between them so that it can be corrected in the next edition.</p>`;
  const mani = `<section class="full mani" id="manifesto"><div class="logo">${logo.replace(/width="2400" height="560"/, 'width="100%"')}</div><div class="art">${art({ n: 110, sw: 0.6, dim: 0.8 })}</div><div class="shade" style="position:absolute;inset:0;background:linear-gradient(180deg,#070b1600 10%,#070b16d9 45%,#070b16)"></div><div class="in"><h1>ONE ORIGIN.<br>INFINITE INTELLIGENCE.</h1>${e.manifesto.map((x) => `<p>${x}</p>`).join("")}<p class="omega">ONEAI LABS Ω</p><p class="end">WE ARE ONE CONNECTION.</p></div></section>`;
  const nm = (p) => pathToFileURL(path.join(here, "node_modules", p)).href;
  const fonts = [...[400, 500, 600, "400-italic"].map((w) => `@fontsource/inter/${w}.css`), ...[400, 600, "400-italic"].map((w) => `@fontsource/source-serif-4/${w}.css`), "@fontsource/jetbrains-mono/400.css", "@fontsource/jetbrains-mono/600.css", ...[400, 500, 600].map((w) => `@fontsource/noto-sans-sc/${w}.css`), ...(zh ? [400, 600].map((w) => `@fontsource/noto-serif-sc/${w}.css`) : [])];
  const body0 = body.indexOf('<section class="full part"');
  return `<!doctype html><html lang="${zh ? "zh-CN" : "en-GB"}"><head><meta charset="utf-8"><title>${e.title} — ${e.kind} V${ed.version}</title>${fonts.map((f) => `<link rel="stylesheet" href="${nm(f)}">`).join("")}<style>@page bleed{size:A4;margin:0}${mb("front", u.contents)}@page plain{size:A4;margin:27mm 17mm 24mm 17mm}${css.join("")}${fs.readFileSync(path.join(here, "print.css"), "utf8")}${V4 ? fs.readFileSync(path.join(here, "v4/print-v4.css"), "utf8") : ""}</style></head><body class="${lang}">${cover}<section class="colophon">${col}</section>${body.slice(0, body.indexOf('<section class="ch" id="summary"'))}<nav class="toc" id="toc"><h2 class="t">${u.contents}</h2>${toc}</nav><nav class="toc figs"><h2 class="t">${u.figures}</h2>${figList}</nav>${body.slice(body.indexOf('<section class="ch" id="summary"'))}${mani}</body></html>`;
}
// Named destinations → page numbers, read back from the rendered file.
async function dests(buf) { const pdf = await PDFDocument.load(buf), idx = new Map(pdf.getPages().map((p, i) => [p.ref.toString(), i + 1])), out = {}; const d = pdf.catalog.lookup(PDFName.of("Dests")); if (d instanceof PDFDict) for (const [k, v] of d.entries()) { const a = v instanceof PDFRef ? pdf.context.lookup(v) : v; if (a instanceof PDFArray) out[k.decodeText()] = idx.get(a.get(0).toString()); } return out; }
// Content wider than the page makes Chrome shrink every page, so fail instead.
const tooWide = async (page) => { const w = Math.round(176 * 96 / 25.4); await page.setViewportSize({ width: w, height: 900 }); return page.evaluate((w) => [...document.querySelectorAll(".ch *,.toc *")].filter((e) => !e.closest("svg") && e.getBoundingClientRect().right > w + 1.5).map((e) => e.tagName + "." + e.className + ":" + e.textContent.slice(0, 50)), w); };
const browser = await chromium.launch({ executablePath: chromePath() });
// --fit: try small typographic variations per chapter and keep the fullest pages.
if (process.argv.includes("--fit")) {
  const { execFileSync } = await import("node:child_process");
  await Promise.all(["en", "zh"].map(async (lang) => {
    layout[lang] = {}; const doc = parseManuscript(manuscript(lang));
    const chapters = doc.parts.flatMap((p) => p.chapters).filter((c) => !["appb", "appg"].includes(c.id)); await Promise.all([0, 1].map(async (w) => { const tmp = path.join(here, `.fit-${lang}${w}.html`), pf = path.join(here, `.fit-${lang}${w}.pdf`), page = await browser.newPage(); const queue = chapters.filter((_, i) => i % 2 === w);
    for (const ch of queue) { const hasFig = ch.blocks.some((b) => b.type === "figure"); let best = null;
      for (let s = 0; s <= (hasFig ? 7 : 0); s++) { if (shiftFigures(ch, s) === null) continue; for (const f of hasFig ? [1, 0.92, 0.84] : [1]) for (const k of [1, 0.98, 0.96, 1.025]) {
        layout[lang][ch.id] = { s, f, k }; const full = html(lang, { parts: [doc.parts[0], { ...doc.parts[1], chapters: [ch] }] }, null); const a = full.indexOf("<body"), b = full.indexOf(`<section class="ch" id="${ch.id}"`), e = full.indexOf("</section><section class=\"full", b);
        fs.writeFileSync(tmp, full.slice(0, full.indexOf(">", a) + 1) + full.slice(b, e) + "</section></body></html>"); await page.goto(pathToFileURL(tmp).href); await page.evaluate(() => document.fonts.ready); fs.writeFileSync(pf, await page.pdf({ preferCSSPageSize: true }));
        const box = execFileSync("pdftotext", ["-bbox", pf, "-"], { maxBuffer: 1e8 }).toString().split("<page ").slice(1).map((t) => Math.max(0, ...[...t.matchAll(/yMax="([\d.]+)"/g)].map((m) => +m[1]).filter((y) => y < 772)));
        const gaps = box.slice(0, -1).reduce((x, y) => x + Math.max(0, 750 - y) ** 1.35 / 40, 0), last = box.at(-1), tail = last < 260 ? 160 + (260 - last) : 0; const cost = box.length * 120 + gaps + tail + s * 4 + (1 - f) * 120 + Math.abs(1 - k) * 260;
        if (!best || cost < best.cost) best = { cost, s, f, k, pages: box.length, last: Math.round(last) }; } }
      layout[lang][ch.id] = { s: best.s, f: best.f, k: best.k }; console.log(lang, ch.id, JSON.stringify(best)); }
    await page.close(); fs.rmSync(tmp); fs.rmSync(pf); }));
    layout[lang] = Object.fromEntries(chapters.map((c) => [c.id, layout[lang][c.id]]));
  }));
  fs.writeFileSync(layoutFile, JSON.stringify(layout, null, 1) + "\n");
}
for (const lang of ["en", "zh"].includes(process.argv[2]) ? [process.argv[2]] : ["en", "zh"]) {
  const doc = parseManuscript(manuscript(lang));
  const tmp = path.join(here, `.build-${lang}.html`); let pages = null, buf;
  for (let pass = 0; pass < 4; pass++) {
    fs.writeFileSync(tmp, html(lang, doc, pages)); const page = await browser.newPage(); await page.goto(pathToFileURL(tmp).href); await page.evaluate(() => document.fonts.ready);
    const wide = await tooWide(page); if (wide.length) throw new Error(`${lang}: wider than the page: ${wide.join(" | ")}`);
    buf = await page.pdf({ preferCSSPageSize: true, printBackground: true, outline: true, tagged: true }); await page.close();
    const next = await dests(buf); if (JSON.stringify(next) === JSON.stringify(pages)) break; pages = next; if (pass === 3) throw new Error("page numbers did not settle");
  }
  const pdf = await PDFDocument.load(buf), e = ed[lang];
  pdf.setTitle(`${e.title} — ${e.kind} V${ed.version}: ${e.subtitle}`, { showInWindowTitleBar: true }); pdf.setAuthor("OneAI Labs"); pdf.setSubject(e.line); pdf.setKeywords(["OneAI Labs", "Omega", "vision", "intelligence infrastructure", `V${ed.version}`]); pdf.setCreator("OneAI Labs publication pipeline"); pdf.setLanguage(lang === "zh" ? "zh-CN" : "en-GB"); const when = new Date(`${ed.date}T00:00:00Z`); pdf.setCreationDate(when); pdf.setModificationDate(when);
  pdf.catalog.set(PDFName.of("PageMode"), PDFName.of("UseOutlines"));
  const out = await pdf.save(); const dir = paths.pdf; fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, e.file), out); if (!process.env.KEEP) fs.rmSync(tmp);
  const missing = [...html(lang, doc, pages).matchAll(/href="#([\w-]+)"/g)].map((m) => m[1]).filter((id) => !pages[id] && id !== "cover"); console.log(lang, pdf.getPageCount(), "pages", (out.length / 1e6).toFixed(2), "MB", missing.length ? `missing targets: ${[...new Set(missing)]}` : "all links resolve");
}
await browser.close();
