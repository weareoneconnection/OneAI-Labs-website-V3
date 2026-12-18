// Small drawing kit for the white-paper figures. No runtime dependencies.
export const C = { ink: "#0b1020", deep: "#16233f", blue: "#2f6bff", sky: "#7fa6ff", mute: "#586577", faint: "#8a96a8", line: "#c9d2df", soft: "#e8edf4", panel: "#f4f7fb", white: "#ffffff", warn: "#9a4b2c" };
export const D = { ink: "#f3f6fc", deep: "#d5deef", blue: "#6f9bff", sky: "#a9c3ff", mute: "#a9b6cc", faint: "#7c8aa4", line: "#34435f", soft: "#1b2740", panel: "#101a30", white: "#070b16", warn: "#e0a384" };
export const SANS = "Inter,'Inter Variable','Noto Sans SC','PingFang SC','Microsoft YaHei',system-ui,sans-serif";
export const MONO = "'JetBrains Mono',ui-monospace,Menlo,'Noto Sans SC','PingFang SC',monospace";
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const cjk = /[\u2e80-\u9fff\uff00-\uffef\u3000-\u303f]/;
export const tw = (s, size, bold = false) => { let w = 0; for (const ch of String(s)) w += cjk.test(ch) ? 1 : /[A-Z0-9MW—→≤×]/.test(ch) ? 0.67 : /[ilj.,:;'| ()]/.test(ch) ? 0.3 : 0.545; return w * size * (bold ? 1.04 : 1); };
export function wrap(text, size, max, bold) {
  const toks = String(text).match(/[\u2e80-\u9fff\uff00-\uffef\u3000-\u303f][，。；：、）」？]*|[^\s\u2e80-\u9fff\uff00-\uffef\u3000-\u303f]+|\s+/g) || [];
  const out = []; let cur = "";
  for (const t of toks) { if (cur && tw((cur + t).trimEnd(), size, bold) > max) { out.push(cur.trim()); cur = t.trimStart(); } else cur += t; }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
export const r1 = (n) => Math.round(n * 10) / 10;
export function kit(theme) {
  const P = theme === "dark" ? D : C;
  const k = {
    P,
    t(x, y, s, o = {}) {
      const { size = 14, w = 400, fill = P.ink, a = "start", mono = false, ls, op, rot } = o;
      return `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}"${w !== 400 ? ` font-weight="${w}"` : ""} fill="${fill}"${a !== "start" ? ` text-anchor="${a}"` : ""}${mono ? ` font-family="${MONO}"` : ""}${ls ? ` letter-spacing="${ls}"` : ""}${op ? ` opacity="${op}"` : ""}${rot ? ` transform="rotate(${rot} ${r1(x)} ${r1(y)})"` : ""}>${esc(s)}</text>`;
    },
    // wrapped text, returns string; y is first baseline
    p(x, y, s, max, o = {}) {
      const size = o.size || 13, lh = o.lh || size * 1.38; let ls = wrap(s, size, max, (o.w || 400) > 500);
      return ls.map((l, i) => k.t(x, y + i * lh, l, { ...o, size })).join("");
    },
    // wrapped text vertically centred on cy
    c(x, cy, s, max, o = {}) {
      const size = o.size || 13, lh = o.lh || size * 1.32; const ls = wrap(s, size, max, (o.w || 400) > 500);
      const y0 = cy - ((ls.length - 1) * lh) / 2 + size * 0.36;
      return ls.map((l, i) => k.t(x, y0 + i * lh, l, { a: "middle", ...o, size })).join("");
    },
    rect(x, y, w, h, o = {}) { const { fill = "none", stroke = P.line, sw = 1, r = 3, dash, op } = o; return `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ""}${op ? ` opacity="${op}"` : ""}/>`; },
    circ(x, y, r, o = {}) { const { fill = "none", stroke = P.line, sw = 1, dash, op } = o; return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ""}${op ? ` opacity="${op}"` : ""}/>`; },
    path(d, o = {}) { const { fill = "none", stroke = P.ink, sw = 1.2, dash, end, start, op, cap } = o; return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ""}${end ? ` marker-end="url(#${end})"` : ""}${start ? ` marker-start="url(#${start})"` : ""}${op ? ` opacity="${op}"` : ""}${cap ? ` stroke-linecap="${cap}"` : ""}/>`; },
    // edge whose stroke encodes maturity
    e(d, s = "I", o = {}) {
      const m = { V: { stroke: P.blue, sw: 2.4, end: "ab" }, I: { stroke: P.ink, sw: 1.3, end: "ak" }, P: { stroke: P.mute, sw: 1.3, dash: "6 4", end: "am" }, L: { stroke: P.faint, sw: 1.3, dash: "1.5 4", end: "af", cap: "round" } }[s];
      return k.path(d, { ...m, ...o });
    },
    tag(x, y, s) { // maturity mark: small filled glyph
      const g = { V: k.circ(x, y, 4.6, { fill: P.blue, stroke: P.blue }), I: k.circ(x, y, 4.3, { fill: P.ink, stroke: P.ink }), R: k.circ(x, y, 4.3, { stroke: P.ink, sw: 1.3 }) + `<path d="M${r1(x)} ${r1(y - 4.3)}a4.3 4.3 0 0 1 0 8.6z" fill="${P.ink}"/>`, P: k.circ(x, y, 4.3, { stroke: P.mute, sw: 1.3 }), L: k.circ(x, y, 4.3, { stroke: P.faint, sw: 1.3, dash: "1.6 2" }), U: k.circ(x, y, 4.6, { stroke: P.blue, sw: 1.3 }) + k.circ(x, y, 1.6, { fill: P.blue, stroke: "none" }) };
      return g[s];
    },
    defs() { const m = (id, f) => `<marker id="${id}" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="${id === "ab" ? 4.6 : 6.6}" markerHeight="${id === "ab" ? 4.6 : 6.6}" orient="auto-start-reverse"><path d="M0.5 1L9 5L0.5 9z" fill="${f}"/></marker>`; return `<defs>${m("ak", P.ink)}${m("ab", P.blue)}${m("am", P.mute)}${m("af", P.faint)}</defs>`; },
  };
  return k;
}
export function rng(seed) { let s = seed >>> 0; return () => ((s = (Math.imul(s ^ (s >>> 15), 2246822507) + 0x9e3779b9) >>> 0) / 4294967296); }
export const pol = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
export const arc = (cx, cy, r, a0, a1) => { const [x0, y0] = pol(cx, cy, r, a0), [x1, y1] = pol(cx, cy, r, a1); return `M${r1(x0)} ${r1(y0)}A${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${r1(x1)} ${r1(y1)}`; };
