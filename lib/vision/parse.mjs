// Parses the white-paper manuscripts into a small document tree.
// The website and the PDF are both rendered from this tree.

const CITE = /\[(\d+)(?:[–-](\d+))?\]/;
const INLINE = new RegExp([
  String.raw`\*\*(?<b>.+?)\*\*`,
  String.raw`\*(?<i>[^*\s](?:[^*]*[^*\s])?)\*`,
  String.raw`\{(?<s>[VIRPLU])\}`,
  String.raw`\[(?<c1>\d{1,3})(?:[–-](?<c2>\d{1,3}))?\]`,
  String.raw`(?<u>https?:\/\/[^\s，。；）]+[^\s，。；）.,;])`,
  String.raw`(?<m>[a-z]+@[a-z]+\.[a-z]+)`,
  String.raw`(?<ch>Chapter (?<chn>\d\d)|第 (?<chz>\d\d) 章)`,
  String.raw`(?<fg>Figure (?<fgn>\d{1,2})|图 (?<fgz>\d{1,2}))`,
  String.raw`(?<ap>Appendix (?<apn>[A-H])|附录 (?<apz>[A-H]))`,
  String.raw`(?<rq>Research Question (?<rqn>\d{1,2})|研究问题 (?<rqz>\d{1,2}))`,
  String.raw`(?<hy>(?<![\p{L}\p{N}])H(?<hyn>[1-5])(?![\p{L}\p{N}]))`,
  String.raw`(?<tb>Table (?<tbn>\d{1,2}\.\d)|表 (?<tbz>\d{1,2}\.\d))`,
].join("|"), "gu");
const pad = (n) => String(n).padStart(2, "0");

/** Split one line of manuscript text into inline tokens. */
export function inline(text) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push({ t: "text", v: text.slice(last, m.index) });
    const g = m.groups;
    if (g.b) out.push({ t: "b", c: inline(g.b) });
    else if (g.i) out.push({ t: "i", c: inline(g.i) });
    else if (g.s) out.push({ t: "status", v: g.s });
    else if (g.c1) out.push({ t: "cite", v: m[0], href: `#ref-${g.c1}` });
    else if (g.u) out.push({ t: "url", v: g.u, href: g.u });
    else if (g.m) out.push({ t: "url", v: g.m, href: `mailto:${g.m}` });
    else if (g.ch) out.push({ t: "ref", v: g.ch, href: `#ch${g.chn || g.chz}` });
    else if (g.fg) out.push({ t: "ref", v: g.fg, href: `#fig-${pad(g.fgn || g.fgz)}` });
    else if (g.ap) out.push({ t: "ref", v: g.ap, href: `#app${(g.apn || g.apz).toLowerCase()}` });
    else if (g.rq) out.push({ t: "ref", v: g.rq, href: `#rq-${pad(g.rqn || g.rqz)}` });
    else if (g.hy) out.push({ t: "ref", v: g.hy, href: `#hyp-${g.hyn}` });
    else if (g.tb) out.push({ t: "ref", v: g.tb, href: `#table-${(g.tbn || g.tbz).replace(".", "-")}` });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ t: "text", v: text.slice(last) });
  return out;
}

const cells = (line) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

/** Parse a manuscript. Throws on anything the format does not define. */
export function parseManuscript(source) {
  const lines = source.replace(/\r/g, "").split("\n");
  const parts = [];
  let part, chapter, tables = 0, section = 0;
  const push = (block) => { if (!chapter) throw new Error(`Block outside a chapter: ${JSON.stringify(block).slice(0, 80)}`); chapter.blocks.push(block); };
  const tableId = () => { tables += 1; const k = chapter.id.startsWith("ch") ? String(Number(chapter.id.slice(2))) : chapter.id.startsWith("app") ? chapter.id.slice(3).toUpperCase() : null; return k ? { number: `${k}.${tables}`, id: `table-${k}-${tables}` } : { number: null, id: null }; };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    let m;
    if ((m = line.match(/^# (?:PART ([IVX]+) — )?(.+)$/))) {
      const key = m[1] ? `part-${m[1].toLowerCase()}` : m[2].toLowerCase();
      part = { id: key, numeral: m[1] ?? null, title: m[1] ? m[2] : null, epigraph: null, chapters: [] };
      parts.push(part); chapter = undefined; continue;
    }
    if ((m = line.match(/^## (?:(Chapter \d\d|第 \d\d 章|Appendix [A-H]|附录 [A-H]) — )?(.+?) \{#(\w+)\}$/))) {
      chapter = { id: m[3], label: m[1] ?? null, title: m[2], blocks: [] }; tables = 0; section = 0; part.chapters.push(chapter); continue;
    }
    if (line.startsWith("> ")) { if (chapter) throw new Error("Epigraph inside a chapter"); part.epigraph = line.slice(2); continue; }
    if ((m = line.match(/^### (.+)$/))) { section += 1; push({ type: "h3", id: `${chapter.id}-${section}`, text: m[1] }); continue; }
    if ((m = line.match(/^:::(\w+)\s*(.*)$/))) {
      const body = [];
      for (i += 1; i < lines.length && lines[i].trim() !== ":::"; i++) if (lines[i].trim()) body.push(lines[i]);
      if (i >= lines.length) throw new Error(`Unclosed :::${m[1]}`);
      if (m[1] === "fig") push({ type: "figure", id: `fig-${m[2]}`, n: Number(m[2]) });
      else if (["rq", "hyp", "stage"].includes(m[1])) { const [n, q] = m[2].split("|").map((x) => x.trim()); push({ type: "rq", id: `${m[1]}-${n === "Ω" ? "omega" : n.toLowerCase()}`, n: m[1] === "hyp" ? `H${n}` : n, question: q, rows: body.map((r) => { const k = r.indexOf("|"); return [r.slice(2, k).trim(), r.slice(k + 1).trim()]; }) }); }
      else if (["define", "key", "note", "formula"].includes(m[1])) push({ type: m[1], lines: body });
      else throw new Error(`Unknown directive ${m[1]}`);
      continue;
    }
    if (line.startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith("|")) rows.push(cells(lines[i++]));
      i -= 1; push({ type: "table", ...tableId(), head: rows[0], rows: rows.slice(2) }); continue;
    }
    if (/^- |^\d+\. /.test(line)) {
      const ordered = !line.startsWith("- "), items = [], re = ordered ? /^\d+\. / : /^- /;
      while (i < lines.length && re.test(lines[i])) items.push(lines[i++].replace(re, ""));
      i -= 1; push({ type: ordered ? "ol" : "ul", items }); continue;
    }
    if ((m = line.match(/^\[(\d+)\] (.+)$/))) {
      const items = [];
      while (i < lines.length && (m = lines[i].match(/^\[(\d+)\] (.+)$/))) { items.push({ n: Number(m[1]), text: m[2] }); i += 1; }
      i -= 1; push({ type: "refs", items }); continue;
    }
    push({ type: "p", text: line });
  }
  return { parts };
}

export const plain = (text) => inline(text).map(function f(x) { return x.c ? x.c.map(f).join("") : x.t === "status" || x.t === "cite" ? "" : x.v; }).join("").replace(/\s+/g, " ").replace(/ ([.,;:，。；])/g, "$1").trim();
export const STATUS = {
  V: { en: "Verified", zh: "已验证" }, I: { en: "Implemented", zh: "已实现" }, R: { en: "Research", zh: "研发中" },
  P: { en: "Planned", zh: "计划中" }, L: { en: "Long-term", zh: "长期研究" }, U: { en: "Vision", zh: "愿景" },
};
export { CITE };
