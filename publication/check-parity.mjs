// Structural parity between the English and Chinese manuscripts.
import fs from "node:fs";
const root = new URL("../content/vision/", import.meta.url);
const read = (l) => fs.readFileSync(new URL(`ONEAI_LABS_VISION_WHITEPAPER_${l}.md`, root), "utf8");
function blocks(src) {
  const out = []; let id = "front"; let table = false;
  for (const line of src.split("\n")) {
    const h = line.match(/^## .*\{#(\w+)\}/);
    if (h) id = h[1];
    if (!line.trim()) { table = false; continue; }
    let t = "p";
    if (/^# /.test(line)) t = "h1"; else if (h) t = "h2"; else if (/^### /.test(line)) t = "h3";
    else if (/^:::\w+/.test(line)) t = line.match(/^:::(\w+(?: \d+)?)/)[1]; else if (line.startsWith(":::")) t = "end";
    else if (line.startsWith("> ")) t = "q"; else if (line.startsWith("- ")) t = "li"; else if (/^\d+\. /.test(line)) t = "ol";
    else if (/^\[\d+\]/.test(line)) t = "ref"; else if (line.startsWith("|")) t = `tr${line.split("|").length - 2}`;
    out.push({ id, t, line, tags: (line.match(/\{[VIRPLU]\}/g) || []).sort().join(""), cites: (line.match(/\[\d+(?:[–-]\d+)?\]/g) || []).sort().join("") });
  }
  return out;
}
const en = blocks(read("EN")), zh = blocks(read("ZH"));
let bad = 0;
const ids = [...new Set(en.map((b) => b.id))];
for (const id of ids) {
  const a = en.filter((b) => b.id === id), b = zh.filter((x) => x.id === id);
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) {
    const x = a[i], y = b[i];
    const why = !x || !y ? "missing" : x.t !== y.t ? `type ${x.t}/${y.t}` : x.tags !== y.tags ? `tags ${x.tags}/${y.tags}` : x.cites !== y.cites ? `cites ${x.cites}/${y.cites}` : "";
    if (why) { bad++; console.log(`${id} #${i} ${why}\n  EN ${x?.line.slice(0, 110)}\n  ZH ${y?.line.slice(0, 80)}`); if (/missing|type/.test(why)) break; }
  }
}
for (const [l, s] of [["EN", read("EN")], ["ZH", read("ZH")]]) {
  const body = s.split("\n").filter((x) => !/^\[\d+\] /.test(x)).join("\n"); const cited = new Set();
  for (const m of body.matchAll(/\[(\d+)(?:[–-](\d+))?\]/g)) for (let i = +m[1]; i <= +(m[2] || m[1]); i++) cited.add(i);
  const refs = [...s.matchAll(/^\[(\d+)\] /gm)].map((m) => +m[1]);
  const un = refs.filter((r) => !cited.has(r)), miss = [...cited].filter((c) => !refs.includes(c));
  if (un.length || miss.length) { bad++; console.log(l, "uncited", un, "undefined", miss); }
  if (/global\s*infra/i.test(s)) { bad++; console.log(l, "forbidden name"); }
  console.log(l, "blocks", (l === "EN" ? en : zh).length, "refs", refs.length, "figures", (s.match(/^:::fig/gm) || []).length);
}
console.log(bad ? `${bad} differences` : "parity ok"); process.exitCode = bad ? 1 : 0;
