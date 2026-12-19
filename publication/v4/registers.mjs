// Derives the hypotheses register, the bibliography and the website summary from the two manuscripts,
// so that they cannot drift from the paper. usage: node v4/registers.mjs (from publication/)
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)), docs = path.join(here, "docs"); fs.mkdirSync(docs, { recursive: true });
const src = Object.fromEntries(["EN", "ZH"].map((l) => [l, fs.readFileSync(path.join(here, `../../content/vision/v4/ONEAI_LABS_VISION_WHITEPAPER_V4_${l}.md`), "utf8")]));
const blocks = (s, kind) => [...s.matchAll(new RegExp(`^:::${kind} (\\S+) \\| (.+)\\n([\\s\\S]*?)\\n:::$`, "gm"))].map(([, n, title, body]) => ({ n, title, rows: body.split("\n").map((r) => r.replace(/^- /, "").split(" | ")) }));
const NAMES = { V: ["Verified", "已验证"], I: ["Implemented", "已实现"], R: ["Research", "研发中"], P: ["Planned", "计划中"], L: ["Long-term research", "长期研究"], U: ["Ultimate vision", "终极愿景"] };
const label = (s, i) => s.replace(/\{([VIRPLU])\}/g, (_, k) => `[${NAMES[k][i]}]`);
const table = (a, b) => `| EN | 中文 |\n| --- | --- |\n${a.rows.map((r, i) => `| **${r[0]}.** ${label(r.slice(1).join(" "), 0).replace(/\|/g, "\\|")} | **${b.rows[i][0]}。** ${label(b.rows[i].slice(1).join(" "), 1).replace(/\|/g, "\\|")} |`).join("\n")}`;
const pair = (kind, pre) => { const a = blocks(src.EN, kind), b = blocks(src.ZH, kind); if (!a.length || a.length !== b.length) throw new Error(kind); return a.map((x, i) => `## ${pre}${x.n}. ${x.title}\n\n${b[i].title}\n\n${table(x, b[i])}`).join("\n\n"); };
fs.writeFileSync(path.join(docs, "RESEARCH_HYPOTHESES_REGISTER.md"), `# Research Hypotheses Register, Version 4.0 / 研究假设登记册 4.0 版

Generated from Appendix B and Chapter 27 of the white paper. Numbers in brackets refer to the bibliography. All thresholds are proposals until they are registered in public. **None of the five hypotheses has been confirmed or refuted.**

由白皮书附录 B 与第 27 章生成。方括号中的数字对应参考文献。所有阈值在公开登记之前都只是建议。**五个假设均未得到证实，也未被推翻。**

# Five hypotheses / 五个假设

${pair("hyp", "H")}

# Ten research questions / 十个研究问题

${pair("rq", "RQ ")}

# Eight stages / 八个阶段

${pair("stage", "Stage ")}
`);
const refs = [...src.EN.matchAll(/^\[(\d+)\] (.+)$/gm)].map((m) => [+m[1], m[2]]);
const body = src.EN.slice(0, src.EN.indexOf("{#appg}")), used = new Map(); let ch = "";
for (const line of body.split("\n")) { const h = line.match(/^## (Chapter \d+|Appendix [A-H]|[\w ]+)/); if (h) ch = h[1]; for (const m of line.matchAll(/\[(\d{1,3})(?:[–-](\d{1,3}))?\]/g)) for (let k = +m[1]; k <= +(m[2] ?? m[1]); k++) used.set(k, (used.get(k) ?? new Set()).add(ch)); }
const company = new Set([99, 100, 101, 102, 103, 104, 105, 106, 107]);
const short = (s) => [...s].join(", ").replace(/Chapter /g, "Ch. ").replace(/Appendix /g, "App. ");
fs.writeFileSync(path.join(docs, "REFERENCES_AND_BIBLIOGRAPHY.md"), `# References and Bibliography, Version 4.0 / 参考文献 4.0 版

References 1 to 69 were checked at the source on 18 December 2026 and references 70 to 110 on 19 December 2026. "Company" marks a claim made by the organisation that benefits from it. OneAI Labs has not reproduced those claims.

第 1 至 69 条核对于 2026 年 12 月 18 日，第 70 至 110 条核对于 2026 年 12 月 19 日。"Company" 表示由受益机构自行发布的主张，OneAI Labs 没有复现。

| No. | Reference | Type | Cited in |
| --- | --- | --- | --- |
${refs.map(([n, t]) => `| ${n} | ${t.replace(/\|/g, "\\|")} | ${company.has(n) ? "Company" : "Scholarly, standard or public text"} | ${used.has(n) ? short(used.get(n)) : "**not cited**"} |`).join("\n")}
`);
const missing = refs.filter(([n]) => !used.has(n)).map(([n]) => n), dangling = [...used.keys()].filter((n) => n > refs.length);
const sum = (l, h) => { const s = src[l]; const a = s.indexOf("\n", s.indexOf("{#summary}")); return label(s.slice(a, s.indexOf("\n# ", a)), l === "EN" ? 0 : 1).replace(/^:::(key)?\n?/gm, "").trim(); };
for (const [l, t, pdf] of [["EN", "OneAI Labs Ω: Ultimate Vision White Paper V4.0, Executive Summary", "EN"], ["ZH", "OneAI Labs Ω——终极愿景白皮书 V4.0：执行摘要", "CN"]]) fs.writeFileSync(path.join(docs, `WEBSITE_EXECUTIVE_SUMMARY_${pdf}.md`), `# ${t}\n\n<!-- ${l === "EN" ? "Prepared for the website. Not published until the owner approves Version 4.0." : "供官网使用。在负责人批准 4.0 版之前不发布。"} -->\n\n${sum(l)}\n`);
console.log("references", refs.length, "uncited", missing.join(",") || "none", "dangling", dangling.join(",") || "none");
