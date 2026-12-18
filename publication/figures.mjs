// Renders the white-paper figures in English and Chinese. EDITION=v4 selects Version 4.0.
import fs from "node:fs";
import path from "node:path";
import { kit, esc, SANS } from "./figures/kit.mjs";
import * as A from "./figures/a.mjs";
import * as B from "./figures/b.mjs";
import { P, V4 } from "./edition.mjs";
const { CAP } = await import(V4 ? "./figures/captions-v4.mjs" : "./figures/captions.mjs");
const F = V4 ? await import("./figures/v4.mjs") : { ...A, ...B }, EDGE = V4 ? ["f06", "f19"] : ["f04", "f14"];
const ST = { V: ["Verified", "已验证"], I: ["Implemented", "已实现"], R: ["Research", "研发中"], P: ["Planned", "计划中"], L: ["Long-term research", "长期研究"], U: ["Vision", "愿景"] };
const meta = {};
for (const [li, lang] of ["en", "zh"].entries()) {
  const dir = path.join(P.figures, lang); fs.mkdirSync(dir, { recursive: true });
  for (let n = 1; n <= P.count; n++) {
    const id = String(n).padStart(2, "0"), f = F[`f${id}`], k = kit(f.theme), L = (e, z) => (li ? z : e);
    const extra = (f.legend ? 34 : 0) + (f.concept ? 30 : 0), H = f.h + extra, T = f.top || 0; let foot = "", y = f.h + 14;
    if (f.legend) { let x = 20; for (const s of f.legend) { const lab = ST[s][li]; const edge = EDGE.includes(`f${id}`); foot += edge ? k.e(`M${x} ${y - 4}h30`, s) + k.t(x + 38, y, lab, { size: 12.5, fill: k.P.mute }) : k.tag(x + 5, y - 4, s) + k.t(x + 16, y, lab, { size: 12.5, fill: k.P.mute }); x += (edge ? 62 : 44) + lab.length * (li ? 13 : 7.2); } y += 34; }
    if (f.concept) foot += k.t(20, y, L("CONCEPTUAL ILLUSTRATION", "概念示意图"), { size: 12, w: 650, fill: k.P.blue, ls: L(1, 2) });
    const bg = f.theme === "dark" ? `<rect width="900" height="${H}" fill="#070b16"/>` : `<rect width="900" height="${H}" fill="#ffffff"/>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${T} 900 ${H - T}" width="900" height="${H - T}" role="img" aria-labelledby="t" lang="${li ? "zh-CN" : "en"}" font-family="${SANS}"><title id="t">${esc(CAP[n][li])}</title>${k.defs()}${bg}${f.draw(k, L)}${foot}</svg>\n`;
    if (/NaN|undefined/.test(svg)) throw new Error(`figure ${id} ${lang}`);
    fs.writeFileSync(path.join(dir, `fig-${id}.svg`), svg);
    (meta[n] ??= { h: H - T, dark: f.theme === "dark", kind: CAP[n][2], en: CAP[n][0], zh: CAP[n][1] });
  }
}
fs.writeFileSync(P.captions, JSON.stringify(meta, null, 1) + "\n");
console.log(`figures: ${P.count * 2} files`);
