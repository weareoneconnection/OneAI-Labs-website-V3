// Contact sheets for visual review: node shots.mjs <outDir>
import { chromium } from "playwright-core"; import fs from "node:fs"; import path from "node:path"; import { chromePath } from "./chrome.mjs"; import { P } from "./edition.mjs";
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true }); const b = await chromium.launch({ executablePath: chromePath() });
const p = await b.newPage({ viewport: { width: 1860, height: 1000 } });
for (const lang of (process.argv[4] || "en,zh").split(",")) { const ids = process.argv[3] ? process.argv[3].split(",").map(Number) : Array.from({ length: P.count }, (_, i) => i + 1);
  for (let i = 0; i < ids.length; i += 4) { const im = ids.slice(i, i + 4).map((n) => fs.readFileSync(path.join(P.figures, lang, `fig-${String(n).padStart(2, "0")}.svg`), "utf8").replace(/id="(a[bkmf]|t)"/g, `id="$1${n}"`).replace(/url\(#(a[bkmf])\)/g, `url(#$1${n})`));
    await p.setContent(`<style>body{margin:8px;display:grid;grid-template-columns:900px 900px;gap:16px;background:#ccc;align-items:start}</style>${im.join("")}`); await p.screenshot({ path: `${out}/${lang}-${String(i / 4 + 1).padStart(2, "0")}.png`, fullPage: true }); } }
await b.close();
