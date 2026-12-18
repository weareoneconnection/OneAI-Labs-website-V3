// Figures 01–13. Each function receives (k, L) where L(en, zh) selects the language.
import { rng, pol, arc, r1, wrap } from "./kit.mjs";
const W = 900;
const box = (k, x, y, w, h, name, sub, o = {}) => {
  const P = k.P; const { tag, fill = P.white, stroke = P.ink, sw = 1.1, dash, nameSize = 15, subSize = 12.5, dark, nameFill } = o;
  const ink = dark ? P.white : nameFill || P.ink, mu = dark ? "#c3cee2" : P.mute;
  const a = wrap(name, nameSize, w - 12, true), b = sub ? wrap(sub, subSize, w - 12) : [];
  const la = nameSize * 1.2, lb = subSize * 1.28, gap = b.length ? 5 : 0, H = a.length * la + b.length * lb + gap; let yy = y + (h - H) / 2, t = "";
  for (const l of a) { t += k.t(x + w / 2, yy + la * 0.8, l, { size: nameSize, w: 600, fill: ink, a: "middle" }); yy += la; } yy += gap;
  for (const l of b) { t += k.t(x + w / 2, yy + lb * 0.8, l, { size: subSize, fill: mu, a: "middle" }); yy += lb; }
  return k.rect(x, y, w, h, { fill: dark ? P.ink : fill, stroke: dark ? P.ink : stroke, sw, dash }) + t + (tag ? k.tag(x + w - 10, y + 10, tag) : "");
};
export { box, W };
// The Omega stroke used by the frontispiece, the cover and Figure 25.
export function omegaStrands({ cx, cy, R, n, seed, reach = 1 }) {
  const rand = rng(seed), out = [], A0 = 125, A1 = 415, base = cy + R * 1.04;
  for (let i = 0; i < n; i++) {
    const u = (i / (n - 1)) * 2 - 1, ph = rand() * 6.28, amp = (rand() - 0.5) * R * 0.03, q = rand();
    const half = (t) => R * (0.006 + 0.17 * Math.pow(Math.sin((Math.PI / 2) * Math.min(1, t * 1.05)), 1.6));
    const pts = []; for (let j = 0; j <= 72; j++) { const t = j / 72; pts.push(pol(cx, cy, R + u * half(t) + amp * Math.sin(ph + t * 7) * t * (1 - t) * 3, A0 + (A1 - A0) * t)); }
    const [sx, sy] = pts[0], [ex, ey] = pts[72], ox = cx - R * 1.5, oy = base;
    const fx = cx + R * (1.15 + 0.72 * q) * reach, fy = base - u * R * 0.2 + (rand() - 0.5) * R * 0.05;
    const turn = 0.16 + 0.17 * (1 - u) / 2;
    let d = `M${r1(ox)} ${r1(oy)}C${r1(cx - R * 0.16)} ${r1(oy)} ${r1(sx + 0.2 * R)} ${r1(sy + 0.14 * R)} ${r1(sx)} ${r1(sy)}`;
    for (let j = 4; j <= 72; j += 4) { const a = A0 + ((A1 - A0) * j) / 72, b = a - ((A1 - A0) * 4) / 72, c = pts[j], z = pts[j - 4], rr = Math.hypot(c[0] - cx, c[1] - cy), h = (4 / 3) * Math.tan((((A1 - A0) * 4) / 72) * Math.PI / 720) * rr; const T = (g) => [-Math.sin((g * Math.PI) / 180), Math.cos((g * Math.PI) / 180)], tz = T(b), tc = T(a);
      d += `C${r1(z[0] + tz[0] * h)} ${r1(z[1] + tz[1] * h)} ${r1(c[0] - tc[0] * h)} ${r1(c[1] - tc[1] * h)} ${r1(c[0])} ${r1(c[1])}`; }
    d += `C${r1(ex - 0.82 * R * turn)} ${r1(ey + 0.57 * R * turn)} ${r1(cx + R * (0.22 + 0.2 * (u + 1) / 2))} ${r1(fy)} ${r1(fx)} ${r1(fy)}`;
    out.push({ d, end: [fx, fy], origin: [ox, oy], u, rand: rand() });
  }
  return out;
}
export const f01 = { theme: "dark", h: 600, draw(k) {
  let s = ""; const st = omegaStrands({ cx: 440, cy: 290, R: 210, n: 66, seed: 11 });
  st.forEach((o, i) => { const key = i % 11 === 5; s += k.path(o.d, { stroke: key ? "#7ea4ff" : "#c9d7f5", sw: key ? 1.3 : 0.6, op: key ? 0.95 : r1(0.25 + 0.4 * o.rand) }) + k.circ(o.end[0], o.end[1], key ? 2.8 : 1.3, { fill: key ? "#7ea4ff" : "#c9d7f5", stroke: "none", op: key ? 1 : 0.6 }); });
  const [x, y] = st[0].origin; return s + k.circ(x, y, 4.5, { fill: "#ffffff", stroke: "none" }) + k.circ(x, y, 12, { stroke: "#7ea4ff", sw: 0.9 });
} };
export const f02 = { h: 610, draw(k, L) {
  const P = k.P, cx = 450, cy = 282, R = 188; let s = "";
  const n = [["THINK", L("What is the case, and what follows?", "实际情况是什么，由此推出什么？")], ["COMPUTE", L("What does it cost to find out?", "弄清楚要付出什么代价？")], ["CREATE", L("What does not exist, and should?", "什么尚不存在而应当存在？")], ["ACT", L("What may be changed, by whom?", "什么可以改变，由谁改变？")], ["EVOLVE", L("What did the result teach?", "结果教会了什么？")], ["CONNECT", L("Who else is affected, and who knows?", "还有谁受影响，还有谁知道？")]];
  const zh = { THINK: "认知", COMPUTE: "计算", CREATE: "创造", ACT: "行动", EVOLVE: "进化", CONNECT: "连接" };
  const prof = [0.86, 0.78, 0.8, 0.44, 0.72, 0.76];
  for (const g of [0.25, 0.5, 0.75, 1]) s += `<path d="M${n.map((_, i) => pol(cx, cy, 120 * g, -90 + i * 60).map(r1).join(" ")).join("L")}Z" fill="none" stroke="${P.line}" stroke-width="${g === 1 ? 1 : 0.7}"/>`;
  n.forEach((_, i) => { const [x, y] = pol(cx, cy, 120, -90 + i * 60); s += k.path(`M${cx} ${cy}L${r1(x)} ${r1(y)}`, { stroke: P.line, sw: 0.7 }); });
  s += `<path d="M${n.map((_, i) => pol(cx, cy, 120 * prof[i], -90 + i * 60).map(r1).join(" ")).join("L")}Z" fill="${P.blue}" fill-opacity=".1" stroke="${P.blue}" stroke-width="1.6"/>`;
  s += k.circ(cx, cy, 120 * 0.44, { stroke: P.blue, sw: 1.1, dash: "4 4" });
  { const [x, y] = pol(cx, cy, 120 * 0.44, 90); s += k.circ(x, y, 4.5, { fill: P.blue, stroke: P.white, sw: 1.5 }); }
  n.forEach(([a, q], i) => {
    const ang = -90 + i * 60; s += k.path(arc(cx, cy, R, ang + 13, ang + 47), { sw: 1.4, end: "ak" });
    const [x, y] = pol(cx, cy, R, ang); s += k.circ(x, y, 24, { fill: P.ink, stroke: P.ink }) + k.t(x, y + 5, i + 1, { size: 15, w: 600, fill: P.white, a: "middle" });
    const left = i > 3, mid = i % 3 === 0; const lx = mid ? x : left ? x - 38 : x + 38, ly = i === 3 ? y + 46 : mid ? y - 54 : y - 8, an = mid ? "middle" : left ? "end" : "start";
    const name = L(a, `${a} ${zh[a]}`); s += k.t(lx, ly, name, { size: 17, w: 650, a: an, ls: 0.6 }) + k.p(lx, ly + 20, q, mid ? 340 : 210, { size: 13, fill: P.mute, a: an });
  });
  s += k.p(60, 574, L("Shaded profile: an illustration, not a measurement. The dashed circle marks the limiting capacity; under Hypothesis 1, verified yield follows it.", "阴影轮廓为示意，并非测量结果。虚线圆标出限制性能力；按照假设 1，已验证产出随它而定。"), 800, { size: 12.5, fill: P.mute });
  return s;
} };
export const f03 = { h: 640, draw(k, L) {
  const P = k.P; let s = "";
  const x0 = 60, w = 640;
  s += k.rect(x0, 16, w, 48, { fill: P.panel }) + k.c(x0 + w / 2, 40, L("People and institutions — purpose, approval, refusal", "个人与机构 — 目的、批准、拒绝"), w, { size: 15, w: 550 });
  const layer = (y, h, n, note) => k.rect(x0, y, w, h, { stroke: P.line }) + k.t(x0 + 14, y + 21, n, { size: 12, w: 650, fill: P.blue, ls: L(0.8, 0) }) + k.t(x0 + w - 14, y + 21, note, { size: 12, fill: P.mute, a: "end" });
  s += layer(100, 96, L("OPERATING LAYER", "操作层"), L("goals · authority · continuity", "目标 · 权限 · 连续性"));
  s += box(k, x0 + 14, 132, w - 28, 50, L("TheOne — intelligence operating system", "TheOne — 智能操作系统"), null, { dark: 1, nameSize: 17 });
  s += layer(228, 150, L("ENGINE LAYER", "引擎层"), L("one responsibility each", "各负一责"));
  const en = [["OneMind", L("Cognition", "认知")], ["OneField", L("Knowledge", "知识")], ["OneForge", L("Capability", "能力制造")], ["OneGPU", L("Computation", "计算")], ["OneYi", L("Optimisation", "优化")], ["AI Recycle OS", L("Regeneration", "再生")]];
  en.forEach(([a, b], i) => { const bw = (w - 28 - 16) / 3; s += box(k, x0 + 14 + (i % 3) * (bw + 8), 260 + Math.floor(i / 3) * 56, bw, 49, a, b, { nameSize: 14.5, subSize: 12 }); });
  s += layer(410, 102, L("SERVICE LAYER", "服务层"), L("carries work to completion", "把工作推进到完成"));
  const sv = [["OneAI Core", L("Models", "模型")], ["OneMission", L("Tasks", "任务")], ["OneClaw", L("Action", "行动")], ["OneAI Bot", L("Dialogue", "对话")], ["Digital Human", L("Presence", "在场")], ["OneHack", L("Defence", "防御")]];
  sv.forEach(([a, b], i) => { const bw = (w - 28 - 40) / 6; s += box(k, x0 + 14 + i * (bw + 8), 442, bw, 56, a, b, { nameSize: 12.5, subSize: 12, stroke: P.faint }); });
  s += layer(544, 84, L("INDUSTRY LAYER", "行业层"), L("meets reality", "面对现实"));
  ["OneVideo", "OneAI Construction", "OneAI Trading OS"].forEach((a, i) => { const bw = (w - 44) / 3; s += box(k, x0 + 14 + i * (bw + 8), 576, bw, 38, a, null, { nameSize: 14, fill: P.panel, stroke: P.line }); });
  for (const y of [64, 196, 378, 512]) s += k.path(`M${x0 + w / 2 - 16} ${y + 3}V${y + (y === 64 ? 33 : 29)}`, { end: "ak", sw: 1.3 }) + k.path(`M${x0 + w / 2 + 16} ${y + (y === 64 ? 34 : 30)}V${y + 4}`, { end: "ak", sw: 1.3 });
  // verifier boundary
  s += k.rect(770, 100, 92, 528, { fill: P.white, stroke: P.blue, sw: 1.8 }) + k.t(816, 364, L("INDEPENDENT VERIFIER", "独立验证器"), { size: 17, w: 650, fill: P.blue, a: "middle", rot: -90, ls: L(1.2, 4) }) + k.t(842, 364, L("separate keys, administration, access to evidence", "独立的密钥、管理方与取证途径"), { size: 12, fill: P.mute, a: "middle", rot: -90 });
  for (const y of [148, 303, 462, 586]) s += k.path(`M${x0 + w + 4} ${y}H766`, { stroke: P.blue, sw: 1.5, end: "ab" });
  s += k.t(735, 92, L("evidence", "证据"), { size: 12, fill: P.blue, a: "middle" });
  s += k.path(`M816 98V40H${x0 + w + 6}`, { stroke: P.blue, sw: 1.5, end: "ab" }) + k.t(760, 32, L("verdicts", "判定"), { size: 12, fill: P.blue, a: "middle" });
  s += k.t(34, 364, L("goals and authority descend · results ascend", "目标与权限向下 · 结果向上"), { size: 12, fill: P.mute, a: "middle", rot: -90 });
  return s;
} };
export const f04 = { h: 568, legend: "VIP", draw(k, L) {
  const P = k.P; let s = "";
  const N = { people: [195, 70], theone: [195, 160], mission: [60, 160], mind: [330, 160], claw: [60, 290], core: [195, 290], field: [330, 290], forge: [265, 400], gpu: [60, 400], yi: [60, 470], rec: [265, 470], ver: [375, 400] };
  const name = { people: L("People", "人"), theone: "TheOne", mission: "OneMission", mind: "OneMind", claw: "OneClaw", core: "OneAI Core", field: "OneField", forge: "OneForge", gpu: "OneGPU", yi: "OneYi", rec: "AI Recycle", ver: L("Verifier", "验证器") };
  const wd = { ver: 72 }, bw = 100, bh = 34;
  const panel = (ox, title, target) => {
    let g = k.t(ox + 10, 24, title, { size: 15, w: 650 });
    const at = (n) => [N[n][0] + ox, N[n][1]];
    const ed = (st, d) => { g += k.e(d.replace(/@(-?[\d.]+)/g, (_, v) => r1(+v + ox)), st, st === "V" ? {} : {}); };
    ed("I", "M@195 88V141"); // people -> theone
    ed("I", "M@143 160H@114"); // theone -> mission
    ed("I", "M@247 154H@276"); ed("I", "M@278 166H@249");
    ed("V", "M@195 272V180"); // core -> theone
    ed("V", "M@164 178L@82 271"); // theone -> claw
    ed("V", "M@226 178L@308 271"); // theone -> field
    ed("V", "M@318 308L@283 381"); // field -> forge
    ed("I", "M@343 272V180"); // field -> mind
    ed("I", "M@78 308C@120 350 @260 350 @304 309"); // claw -> field
    ed("I", "M@240 382L@206 309"); // forge -> core
    if (target) { ed("P", "M@111 400H@212"); ed("P", "M@111 470C@170 470 @170 412 @212 408"); ed("P", "M@265 452V420"); ed("P", "M@250 487C@160 545 @6 520 @6 400C@6 350 @20 320 @42 309"); }
    for (const id of Object.keys(N)) { const [x, y] = at(id), w = wd[id] || bw; const off = !target && ["gpu", "yi", "rec"].includes(id);
      g += k.rect(x - w / 2, y - bh / 2, w, bh, { fill: id === "theone" ? P.ink : id === "people" ? P.panel : P.white, stroke: id === "ver" ? P.blue : off ? P.faint : P.ink, sw: id === "ver" ? 1.6 : 1.1, dash: off ? "4 3" : undefined }) + k.c(x, y, name[id], w - 6, { size: 13, w: 600, fill: id === "theone" ? P.white : id === "ver" ? P.blue : off ? P.mute : P.ink }); }
    return g;
  };
  s += panel(10, L("Reviewed state, December 2026", "审阅所见状态，2026 年 12 月"), false).replace("", "");
  s += k.path("M450 14V505", { stroke: P.line, sw: 1 });
  s += panel(465, L("Target", "目标架构"), true);
  s += k.t(20, 552, L("Dashed boxes are independent programmes with no demonstrated connection. The verifier receives evidence from every system.", "虚线框为独立研发项目，尚无经演示的连接。验证器接收来自每个系统的证据。"), { size: 12, fill: P.mute });
  return s;
} };
export const f05 = { h: 520, draw(k, L) {
  const P = k.P; let s = "";
  const st = [[L("Typed request", "有类型的请求"), L("goal, limits", "目标与约束")], [L("Context firewall", "上下文防火墙"), L("trusted | untrusted", "可信 | 不可信")], [L("Operation graph", "认知操作图"), L("bounded nodes", "节点有界")]];
  s += k.rect(20, 40, 690, 270, { stroke: P.line, dash: "2 3" }) + k.t(32, 60, L("OneMind — an intelligence plane above models", "OneMind — 位于模型之上的智能平面"), { size: 13, w: 650, fill: P.blue });
  st.forEach(([a, b], i) => { s += box(k, 36 + i * 128, 140, 112, 78, a, b, { nameSize: 13.5, subSize: 11.8 }); s += i < 2 ? k.path(`M${150 + i * 128} 179H${161 + i * 128}`, { end: "ak" }) : ""; });
  s += k.path("M406 170C420 170 416 110 432 110", { end: "ak" }) + k.path("M406 179H432", { end: "ak" }) + k.path("M406 188C420 188 416 250 432 250", { end: "ak" });
  s += box(k, 436, 86, 118, 48, L("Solver models", "求解者模型"), null, { nameSize: 13 }) + box(k, 436, 155, 118, 48, L("Critic models", "批评者模型"), null, { nameSize: 13 }) + box(k, 436, 226, 118, 48, L("Calculators", "确定性计算器"), null, { nameSize: 13, fill: P.panel });
  s += k.path("M440 144.5H550", { stroke: P.blue, sw: 1.4, dash: "3 3" });
  s += k.t(495, 76, L("solver and critic isolated", "求解者与批评者相互隔离"), { size: 11.8, fill: P.mute, a: "middle" });
  s += k.path("M556 110C572 110 568 170 584 170", { end: "ak" }) + k.path("M556 179H584", { end: "ak" }) + k.path("M556 250C572 250 568 188 584 188", { end: "ak" });
  s += box(k, 588, 130, 108, 98, L("Proposal", "方案"), L("digest, evidence, uncertainty", "摘要、证据、不确定性"), { dark: 1, nameSize: 15, subSize: 12 });
  s += k.path("M738 20V330", { stroke: P.blue, sw: 2 }) + k.t(752, 34, L("authority boundary", "权限边界"), { size: 12, fill: P.blue, w: 600 });
  s += k.path("M698 179H762", { end: "ak" }) + box(k, 766, 140, 114, 78, L("TheOne and people decide", "由 TheOne 与人决定"), null, { nameSize: 13.5, fill: P.panel, stroke: P.line });
  s += k.p(752, 262, L("OneMind holds no execution authority.", "OneMind 不持有执行权限。"), 108, { size: 12, fill: P.mute });
  // truth ladder
  s += k.t(20, 362, L("Levels of truth", "真值的层级"), { size: 14, w: 650 });
  const lad = [[L("Proposed by a model", "由模型提出"), L("whatever its confidence", "无论多么自信")], [L("Supported by attested evidence", "有经证明的证据支持"), L("source and digest recorded", "来源与摘要有记录")], [L("Externally verified outcome", "经外部验证的结果"), L("judged by another party", "由另一方判定")]];
  lad.forEach(([a, b], i) => { const x = 20 + i * 290, y = 444 - i * 28, h = 50 + i * 28; s += k.rect(x, y, 280, h, { fill: i === 2 ? P.ink : i ? P.soft : P.panel, stroke: "none", r: 0 }) + k.t(x + 14, y + 22, a, { size: 14, w: 600, fill: i === 2 ? P.white : P.ink }) + k.t(x + 14, y + 40, b, { size: 12, fill: i === 2 ? "#c3cee2" : P.mute }); });
  s += k.t(20, 513, L("Agreement among models does not raise a claim to a higher level.", "模型之间的一致，不会使主张升到更高层级。"), { size: 12, fill: P.mute });
  return s;
} };
export const f06 = { h: 500, draw(k, L) {
  const P = k.P; let s = ""; const cx = 230, cy = 225;
  const q = [[L("Content", "内容"), L("what was said", "说了什么"), -1, -1], [L("Provenance", "来源"), L("by whom, from what", "谁说的，依据什么"), 1, -1], [L("Permission", "许可"), L("who may use it, for what", "谁可以用，用于什么"), -1, 1], [L("Lifecycle", "生命周期"), L("until when, replaced by what", "到何时为止，被什么取代"), 1, 1]];
  q.forEach(([a, b, dx, dy], i) => { const x = cx + (dx < 0 ? -192 : 4), y = cy + (dy < 0 ? -132 : 4); s += k.rect(x, y, 188, 128, { fill: i === 0 ? P.ink : P.white, stroke: P.ink, r: 0 }) + k.c(x + 94, y + 52, a, 170, { size: 18, w: 600, fill: i === 0 ? P.white : P.ink }) + k.c(x + 94, y + 82, b, 160, { size: 12.8, fill: i === 0 ? "#c3cee2" : P.mute }); });
  s += k.circ(cx, cy, 30, { fill: P.white, stroke: P.blue, sw: 2 }) + k.c(cx, cy, L("item", "条目"), 50, { size: 13, w: 600, fill: P.blue });
  s += k.t(38, 50, L("A remembered item has four inseparable parts", "一条被记住的内容有四个不可分割的部分"), { size: 14, w: 650 });
  s += k.p(38, 396, L("Remove any one and what remains is data.", "拿掉任何一个，剩下的只是数据。"), 380, { size: 13, fill: P.mute });
  // life states
  s += k.t(500, 50, L("The life of a piece of knowledge", "一条知识的一生"), { size: 14, w: 650 });
  const st = [L("Observed", "被观察"), L("Attributed", "注明来源"), L("Corroborated", "得到佐证"), L("Verified", "经过验证")];
  st.forEach((a, i) => { const y = 78 + i * 66; s += k.rect(530, y, 150, 40, { fill: i === 3 ? P.blue : P.white, stroke: i === 3 ? P.blue : P.ink }) + k.c(605, y + 20, a, 140, { size: 14, w: 600, fill: i === 3 ? P.white : P.ink }); if (i) s += k.path(`M605 ${y - 25}V${y - 4}`, { end: "ak" }); });
  const dn = [[L("Contested", "受到质疑"), 144], [L("Superseded", "被取代"), 224], [L("Forgotten", "被遗忘"), 304]];
  dn.forEach(([a, y], i) => { s += k.rect(738, y, 132, 40, { fill: P.panel, stroke: P.mute, dash: i === 2 ? "3 3" : undefined }) + k.c(804, y + 20, a, 120, { size: 14, w: 600, fill: P.deep }); if (i) s += k.path(`M804 ${y - 39}V${y - 4}`, { end: "ak" }); });
  s += k.path("M682 290C712 290 706 164 734 164", { end: "ak" }) + k.path("M682 232C706 232 706 168 734 166", { end: "ak", sw: 1 }) + k.path("M804 142V98H684", { end: "ak", stroke: P.mute }) + k.t(812, 112, L("re-examined", "重新检验"), { size: 12, fill: P.mute });
  s += k.rect(500, 372, 370, 92, { fill: P.panel, stroke: "none" }) + k.t(514, 394, L("When consent is revoked", "当同意被撤回"), { size: 13, w: 650 }) + k.p(514, 414, L("records leave training, downstream systems receive an event, and a read in progress is invalidated. Data already exported cannot be recalled.", "记录退出训练，下游系统收到事件，正在进行的读取随之失效。已经导出的数据无法收回。"), 342, { size: 12.5, fill: P.mute });
  return s;
} };
export const f07 = { h: 560, draw(k, L) {
  const P = k.P; let s = "";
  s += box(k, 20, 190, 120, 76, L("Person", "人"), L("states a goal", "说明目标"), { fill: P.panel });
  s += k.rect(180, 40, 480, 400, { stroke: P.ink, sw: 1.6 }) + k.t(196, 64, L("TheOne — trusted base", "TheOne — 可信基座"), { size: 14, w: 650 });
  const it = [[L("Goal and success criteria", "目标与成功标准"), L("shown back before work begins", "开工之前先向人复述")], [L("Authority", "权限"), L("scope · budget · expiry", "范围 · 预算 · 期限")], [L("Scheduling", "调度"), L("which model, how much thought, when to stop", "用哪个模型、思考多少、何时停止")], [L("Continuity", "连续性"), L("checkpoints, recovery, identity", "检查点、恢复、身份")]];
  it.forEach(([a, b], i) => { const y = 84 + i * 86; s += k.rect(200, y, 210, 66, { fill: i === 1 ? P.ink : P.white, stroke: P.ink }) + k.c(305, y + 22, a, 200, { size: 14, w: 600, fill: i === 1 ? P.white : P.ink }) + k.c(305, y + 46, b, 196, { size: 12, fill: i === 1 ? "#c3cee2" : P.mute }); if (i) s += k.path(`M305 ${y - 18}V${y - 3}`, { end: "ak" }); });
  s += k.path("M142 222C170 222 168 117 196 117", { end: "ak" });
  s += k.path("M450 96V420", { stroke: P.blue, sw: 2 }) + k.t(462, 92, L("gate", "门禁"), { size: 13, w: 650, fill: P.blue });
  const ex = [L("Memory", "记忆"), L("Models", "模型"), L("Skills and agents", "技能与智能体"), L("Code and browser", "代码与浏览器"), L("Ask a person", "请人决定")];
  ex.forEach((a, i) => { const y = 108 + i * 64; s += k.path(`M412 ${y + 22}H486`, { end: "ak", sw: 1 }) + k.rect(490, y, 152, 44, { fill: i === 4 ? P.panel : P.white, stroke: i === 4 ? P.blue : P.faint }) + k.c(566, y + 22, a, 144, { size: 13.5, w: 550 }); });
  s += k.path("M644 240H706", { end: "ak" }) + box(k, 710, 200, 168, 80, L("World", "现实世界"), L("effects and artefacts", "影响与制品"), { fill: P.panel, stroke: P.line });
  s += k.path("M794 282V336", { stroke: P.blue, sw: 1.8, end: "ab" }) + k.t(804, 314, L("evidence", "证据"), { size: 12.5, fill: P.blue });
  s += k.rect(710, 340, 168, 80, { stroke: P.blue, sw: 1.8, fill: P.white }) + k.c(794, 366, L("Independent Verifier", "独立验证器"), 150, { size: 14, w: 650, fill: P.blue }) + k.c(794, 396, L("receipt bound to revision", "收据绑定到确切版本"), 156, { size: 12, fill: P.mute });
  s += k.path("M794 422V490H80V270", { stroke: P.blue, sw: 1.8, end: "ab" }) + k.t(552, 482, L("verified result returns to the person, and only then becomes experience", "经验证的结果回到人，此后才成为经验"), { size: 13, fill: P.blue, a: "middle" });
  s += k.path("M305 490V411", { stroke: P.blue, sw: 1.6, end: "ab" });
  s += k.t(20, 538, L("Without a candidate deployment, a fresh end-to-end canary and a matching receipt, promotion does not occur.", "没有候选部署、全新的端到端金丝雀和匹配的收据，就不会晋级。"), { size: 12.5, fill: P.mute });
  return s;
} };
export const f08 = { top: 40, h: 500, legend: "VIRL", draw(k, L) {
  const P = k.P; let s = "";
  s += box(k, 20, 190, 128, 76, L("Model", "模型"), L("weights, operations", "权重与操作"), { fill: P.panel, stroke: P.line }) + k.path("M150 228H184", { end: "ak" });
  s += box(k, 188, 180, 138, 96, "OneIR", L("one description of meaning", "对含义的唯一描述"), { dark: 1, nameSize: 18, subSize: 12.5 });
  const row = [[60, L("Metal kernels", "Metal 计算核"), L("hand-written, fast", "手写，追求速度"), "V"], [190, L("Generated kernels", "生成的计算核"), L("for checking", "用于核对"), "I"], [320, L("OneISA simulator", "OneISA 模拟器"), L("draft 32-bit instructions", "32 位指令集草案"), "I"]];
  row.forEach(([y, a, b, t]) => { s += box(k, 384, y, 172, 70, a, b, { tag: t, nameSize: 14.5 }); });
  s += k.path("M328 214C360 214 350 95 380 95", { end: "ak", dash: "6 4", stroke: P.mute }) + k.path("M328 228H380", { end: "ak" }) + k.path("M328 242C360 242 350 355 380 355", { end: "ak" });
  s += k.path("M470 134V186", { stroke: P.blue, sw: 1.8, start: "ab", end: "ab" }) + k.path("M470 264V316", { stroke: P.blue, sw: 1.8, start: "ab", end: "ab" }) + k.p(482, 164, L("differential tests", "随机差分测试"), 125, { size: 12.5, fill: P.blue }) + k.p(482, 294, L("differential tests", "随机差分测试"), 125, { size: 12.5, fill: P.blue });
  s += box(k, 644, 60, 236, 70, L("Apple GPU", "苹果 GPU"), L("measured locally on one machine", "在一台机器上本机实测"), { tag: "V", fill: P.panel }) + k.path("M558 95H640", { stroke: P.blue, sw: 2.2, end: "ab" });
  s += box(k, 644, 190, 236, 70, L("64-bit reference", "64 位参考实现"), L("decides which answer is right", "判定哪个答案正确"), { stroke: P.blue, sw: 1.6 }) + k.path("M642 214H614V112H560", { stroke: P.blue, sw: 1.4, end: "ab" }) + k.path("M642 228H560", { stroke: P.blue, sw: 1.4, end: "ab" });
  s += box(k, 644, 320, 236, 46, L("Register-transfer simulation", "寄存器传输级仿真"), null, { tag: "R", nameSize: 14 }) + k.path("M558 347H640", { end: "ak" });
  s += box(k, 644, 384, 112, 44, "FPGA", null, { tag: "L", dash: "2 3", stroke: P.faint, nameSize: 14 }) + box(k, 768, 384, 112, 44, L("Silicon", "硅片"), null, { tag: "L", dash: "2 3", stroke: P.faint, nameSize: 14 });
  s += k.path("M700 368V381", { stroke: P.faint, dash: "1.5 3" }) + k.path("M758 406H766", { stroke: P.faint, dash: "1.5 3" });
  s += k.t(20, 462, L("Despite its name, OneGPU is not a chip. Nothing below the simulation has been built.", "尽管名字如此，OneGPU 不是芯片。仿真以下的部分都还没有建成。"), { size: 12.8, fill: P.mute });
  return s;
} };
export const f09 = { h: 560, draw(k, L) {
  const P = k.P; let s = ""; const gx = 30, gy = 56, c = 50;
  const gray = (n) => n ^ (n >> 1), at = (r, q) => (gray(r) << 3) | gray(q), path = [[6, 1], [5, 1], [5, 2], [4, 2], [3, 2], [3, 3], [3, 4], [2, 4], [2, 5]].map(([r, q]) => at(r, q));
  const pos = {}; for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) pos[(gray(r) << 3) | gray(q)] = [gx + q * c + c / 2, gy + r * c + c / 2];
  const tested = new Set([...path, at(0, 1), at(1, 3), at(1, 6), at(4, 5), at(6, 4), at(7, 2), at(5, 6), at(2, 1)]); const excl = new Set([at(0, 6), at(0, 7), at(1, 7), at(7, 6), at(7, 7), at(6, 7), at(7, 5)]);
  for (const [v, [x, y]] of Object.entries(pos)) { const n = +v, on = path.includes(n), te = tested.has(n), ex = excl.has(n);
    if (on) s += k.rect(x - 21, y - 21, 42, 42, { fill: "#eaf0ff", stroke: n === path[8] ? P.blue : "none", sw: 1.8, r: 4 });
    for (let b = 0; b < 6; b++) { const yy = y + 12.5 - b * 5, bit = (n >> b) & 1, col = on ? P.blue : ex ? "#d9e0ea" : te ? P.ink : "#9aa6b8", sw = 2; s += bit ? `<path d="M${r1(x - 12)} ${r1(yy)}h24" stroke="${col}" stroke-width="${sw}"/>` : `<path d="M${r1(x - 12)} ${r1(yy)}h9.5m5 0h9.5" stroke="${col}" stroke-width="${sw}"/>`; } }
  for (let i = 1; i < path.length; i++) { const [a, b] = pos[path[i - 1]], [x, y] = pos[path[i]], ux = Math.sign(x - a), uy = Math.sign(y - b); s += k.path(`M${a + ux * 18} ${b + uy * 18}L${x - ux * 18} ${y - uy * 18}`, { stroke: P.blue, sw: 2 }); }
  s += k.t(30, 34, L("64 states, six binary choices; neighbours differ in one line", "64 个状态，六个是非选择；相邻状态只差一爻"), { size: 14, w: 650 });
  s += k.rect(30, 474, 14, 14, { fill: "#eaf0ff", stroke: P.blue }) + k.t(52, 486, L("path of the search", "搜索路径"), { size: 12.5, fill: P.mute }) + k.path("M172 481h14", { sw: 2.4 }) + k.t(194, 486, L("measured", "已测量"), { size: 12.5, fill: P.mute }) + k.path("M282 481h14", { sw: 2.4, stroke: "#9aa6b8" }) + k.t(304, 486, L("predicted only", "仅预测"), { size: 12.5, fill: P.mute }) + k.path("M400 481h14", { sw: 2.4, stroke: "#d9e0ea" }) + k.t(422, 486, L("excluded", "已排除"), { size: 12.5, fill: P.mute });
  s += k.p(30, 516, L("Illustrative search. Real problems have fifteen or more choices; the picture is a way of seeing the space, not a prediction method.", "示意性搜索。真实问题有十五个以上的选择；此图是观察状态空间的方式，不是预测方法。"), 440, { size: 12.2, fill: P.mute });
  const st = [[L("Declare the context", "声明情境"), L("device, model, version, workload", "设备、模型、版本、工作负载")], [L("Exclude invalid states", "排除无效状态"), ""], [L("Measure in pairs", "配对测量"), L("candidate and baseline alternate", "候选与基线交替")], [L("Model the interactions", "对交互建模"), L("choose the next state", "选择下一个状态")], [L("Freeze the winner", "冻结胜者"), L("test on unseen prompts", "用未见过的提示词测试")]];
  st.forEach(([a, b], i) => { const y = 24 + i * 70; s += k.rect(560, y, 310, 52, { stroke: P.ink }) + k.t(576, y + (b ? 22 : 31), `${i + 1}\u2002${a}`, { size: 14, w: 600 }) + (b ? k.t(594, y + 40, b, { size: 12.3, fill: P.mute }) : ""); s += k.path(`M715 ${y + 54}V${y + 67}`, { end: "ak" }); });
  s += k.path("M558 260C530 260 530 192 556 192", { end: "ak" });
  s += k.rect(560, 376, 310, 60, { fill: P.ink, stroke: P.ink }) + k.t(576, 400, L("Acceptance gate", "验收门禁"), { size: 15, w: 650, fill: P.white }) + k.t(576, 421, L("same output · stable timing · faster", "输出一致 · 计时稳定 · 更快"), { size: 12.5, fill: "#c3cee2" });
  s += k.path("M640 438V468", { stroke: P.blue, sw: 1.6, end: "ab" }) + k.path("M790 438V468", { end: "ak" }) + k.t(640, 488, L("human approval", "交由人批准"), { size: 13, w: 600, a: "middle", fill: P.blue }) + k.t(790, 488, L("refused, and recorded", "拒绝并记录"), { size: 13, w: 600, a: "middle" }) + k.p(790, 508, L("−9.35% and −4.82% ended here", "−9.35% 与 −4.82% 止步于此"), 190, { size: 12, fill: P.mute, a: "middle" });
  return s;
} };
export const f10 = { top: 26, h: 470, legend: "VRL", draw(k, L) {
  const P = k.P; let s = "";
  const st = [[L("Software engine", "软件引擎"), "V"], [L("Micro- architecture", "微架构"), "R"], [L("Register- transfer design", "寄存器传输级设计"), "R"], [L("Functional verification", "功能验证"), "R"], [L("Synthesis and timing", "综合与时序"), "L"], [L("FPGA prototype", "FPGA 原型"), "L"], [L("Physical design", "物理设计"), "L"], [L("Foundry kit and tape-out", "工艺套件与流片"), "L"], [L("Packaging and bring-up", "封装与点亮"), "L"], [L("Drivers and supply", "驱动与供应链"), "L"]];
  const w = 82, x0 = 24; st.forEach(([a, t], i) => { const x = x0 + i * (w + 4), top = 250 - i * 17; const on = t !== "L"; s += k.rect(x, top, w, 330 - top, { fill: i === 0 ? P.blue : on ? P.ink : P.white, stroke: on ? "none" : P.faint, dash: on ? undefined : "2 3", r: 0 }) + k.c(x + w / 2, 292, a, w - 8, { size: 12, w: 600, fill: on ? P.white : P.mute }) + k.t(x + w / 2, top + 20, String(i + 1), { size: 13, a: "middle", w: 600, fill: on ? P.white : P.mute, mono: true }); });
  s += k.path("M24 346H362", { stroke: P.ink, sw: 1.4 }) + k.t(24, 368, L("Touched by OneGPU, in software and simulation", "OneGPU 已触及，限于软件与仿真"), { size: 13, w: 600 });
  s += k.path("M368 346H880", { stroke: P.faint, sw: 1.4, dash: "2 4" }) + k.t(368, 368, L("No evidence yet. Each stage has its own specialists, tools and failure modes", "尚无证据。每一阶段都有自己的专家、工具与失败方式"), { size: 13, fill: P.mute });
  s += k.path("M60 150C240 70 560 40 838 60", { stroke: P.blue, sw: 1.3, end: "ab", dash: "6 4" }) + k.t(250, 58, L("workload knowledge informs the design", "对工作负载的理解指引设计"), { size: 13, fill: P.blue, a: "middle" });
  s += k.path("M838 396C560 424 240 424 62 398", { stroke: P.mute, sw: 1.3, end: "am", dash: "6 4" }) + k.t(450, 440, L("measured energy and cost return to the software (co-design, planned)", "实测能耗与成本反馈给软件（协同设计，计划中）"), { size: 13, fill: P.mute, a: "middle" });
  return s;
} };
export const f11 = { h: 600, concept: true, draw(k, L) {
  const P = k.P; let s = "";
  const la = [[L("Human interaction", "人机交互"), L("language, gesture, vision, quiet", "语言、手势、视觉、安静")], [L("Intelligence operating system", "智能操作系统"), L("goals, authority, scheduling, recovery", "目标、权限、调度、恢复")], [L("Cognition and knowledge", "认知与知识"), L("reasoning, world models, governed memory", "推理、世界模型、受治理的记忆")], [L("Capability manufacturing", "能力制造"), L("assembled for a need, then evaluated", "按需组装，再经评测")], [L("Autonomous optimisation", "自主优化"), L("search within approved limits", "在批准范围内搜索")], [L("Compute architecture and runtime", "计算架构与运行时"), L("representations, compilers, precision contracts", "中间表示、编译器、精度契约")], [L("Physical hardware", "物理硬件"), L("commercial first, specialised if justified", "先用商用硬件，确有理由再专用化")]];
  const cx = 250, hw = 190, hh = 56, th = 13;
  for (let i = 6; i >= 0; i--) { const y = 84 + i * 66 + (i > 1 ? 22 : 0); const top = i === 1 ? P.ink : i === 6 ? P.soft : P.white, st = P.ink;
    s += `<path d="M${cx - hw} ${y}v${th}L${cx} ${y + hh + th}L${cx + hw} ${y + th}v${-th}" fill="${i === 1 ? "#1c2c50" : P.soft}" stroke="${st}" stroke-width="1"/><path d="M${cx} ${y - hh}L${cx + hw} ${y}L${cx} ${y + hh}L${cx - hw} ${y}Z" fill="${top}" fill-opacity="${i === 1 ? 1 : 0.96}" stroke="${st}" stroke-width="1"/><path d="M${cx} ${y + hh}v${th}" stroke="${st}" stroke-width="1"/>`;
    const g = []; // texture hints per layer
    if (i === 0) for (const q of [0.35, 0.62, 0.86]) g.push(`M${cx} ${y - hh * q}L${cx + hw * q} ${y}L${cx} ${y + hh * q}L${cx - hw * q} ${y}Z`);
    if (i === 1) g.push(`M${cx} ${y - 18}L${cx + 60} ${y}L${cx} ${y + 18}L${cx - 60} ${y}Z`);
    if (i === 6) for (let a = -4; a <= 4; a++) { const u = a / 5; g.push(`M${r1(cx + u * hw * 0.5 - hw * 0.46)} ${r1(y + u * hh * 0.5 + hh * 0.46 - 0)}L${r1(cx + u * hw * 0.5 + hw * 0.46)} ${r1(y + u * hh * 0.5 - hh * 0.46)}`); }
    g.forEach((d) => (s += k.path(d, { stroke: i === 1 ? "#8fb1ff" : P.line, sw: 0.9 })));
    const ly = y + 2; s += k.path(`M${cx + hw + 4} ${ly}H490`, { stroke: P.line, sw: 1 }) + k.t(500, ly - 3, `${i + 1}\u2002${la[i][0]}`, { size: 15.5, w: 600 }) + k.t(518, ly + 16, la[i][1], { size: 12.8, fill: P.mute }); }
  s += k.path(`M30 ${198}H872`, { stroke: P.blue, sw: 1.8, dash: "8 4" }) + k.t(872, 190, L("isolation boundary: cognition runs above as a guest", "隔离边界：认知是访客，不是主人").replace("above as", "as"), { size: 12.8, w: 600, fill: P.blue, a: "end" });
  return s;
} };
export const f12 = { top: 44, h: 520, draw(k, L) {
  const P = k.P; let s = "";
  const src = [L("Software", "软件"), L("Models", "模型"), L("Agents", "智能体"), L("Algorithms", "算法"), L("Data", "数据")];
  src.forEach((a, i) => { const y = 72 + i * 48; s += k.rect(20, y, 108, 36, { fill: P.panel, stroke: P.line }) + k.c(74, y + 18, a, 100, { size: 13.5, w: 550 }) + k.path(`M130 ${y + 18}C158 ${y + 18} 148 186 172 186`, { sw: 1, end: i === 2 ? "ak" : undefined }); });
  s += box(k, 176, 146, 112, 80, L("Rights check", "权利核查"), L("unknown means no", "不明即拒绝"), { dark: 1, nameSize: 14, subSize: 12 }) + k.path("M290 186H312", { end: "ak" });
  s += k.t(374, 92, L("Deconstruct", "解构"), { size: 14, w: 600, a: "middle" });
  // genes: an asset split into parts
  const cells = [[0, 0, 1], [1, 0, 0], [2, 0, 0], [0, 1, 0], [1, 1, 1], [2, 1, 0], [0, 2, 0], [1, 2, 0], [2, 2, 1]];
  cells.forEach(([x, y, o]) => { s += k.rect(320 + x * 38, 130 + y * 38, 30, 30, { fill: o ? P.blue : P.white, stroke: o ? P.blue : P.ink, r: 2 }); });
  s += k.c(374, 268, L("parts with inputs, outputs, constraints, evidence", "带有输入、输出、约束与证据的部件"), 140, { size: 12, fill: P.mute });
  s += k.path("M434 186H460", { end: "ak" });
  s += box(k, 464, 146, 118, 80, L("Compatibility", "兼容性"), L("types, licences, shapes", "类型、许可、形状"), { nameSize: 14, subSize: 12 }) + k.path("M584 186H608", { end: "ak" });
  s += k.t(650, 112, L("Recombine", "重组"), { size: 14, w: 600, a: "middle" }) + [0, 1, 2].map((i) => k.rect(635 - (i === 0 ? 17 : i === 2 ? -17 : 0), 152 + (i === 1 ? -22 : 14), 30, 30, { fill: P.blue, stroke: P.white, r: 2 })).join("") + k.c(650, 226, L("candidate", "候选"), 90, { size: 12, fill: P.mute });
  s += k.path("M692 186H716", { end: "ak" });
  s += k.rect(720, 138, 160, 96, { stroke: P.blue, sw: 1.8 }) + k.c(800, 164, L("Isolated test", "隔离测试"), 150, { size: 14.5, w: 650, fill: P.blue }) + k.c(800, 202, L("separate worker signs the receipt", "由独立执行者签署收据"), 140, { size: 12.3, fill: P.mute });
  s += k.path("M800 236V286", { stroke: P.blue, sw: 1.6, end: "ab" }) + k.rect(620, 290, 260, 110, { fill: P.panel, stroke: P.ink }) + k.t(636, 314, L("Passport", "护照"), { size: 15, w: 650 }) + k.p(636, 336, L("sources · rights · transformations · tests · limits", "来源 · 权利 · 变换 · 测试 · 局限"), 230, { size: 12.8, fill: P.mute }) + k.t(636, 386, L("state: review required", "状态：需要审查"), { size: 13, w: 600, fill: P.blue });
  s += k.path("M618 345H74V312", { end: "ak", dash: "6 4", stroke: P.mute }) + k.t(330, 336, L("approved assets return to the library with their history", "获批资产带着自己的历史回到资产库"), { size: 12.8, fill: P.mute, a: "middle" });
  s += k.path("M232 228V268", { end: "ak" }) + k.t(232, 288, L("refused", "拒绝"), { size: 12.5, a: "middle", fill: P.mute }) + k.path("M523 228V268", { end: "ak" }) + k.t(523, 288, L("refused", "拒绝"), { size: 12.5, a: "middle", fill: P.mute });
  s += k.rect(20, 424, 860, 76, { fill: "none", stroke: P.line }) + k.t(36, 448, L("What exists", "已有"), { size: 13, w: 650 }) + k.p(36, 468, L("Restricted Python functions: extraction, composition, isolated testing.", "受限的 Python 函数：提取、组合、隔离测试。"), 400, { size: 12.5, fill: P.mute }) + k.t(460, 448, L("What does not", "尚无"), { size: 13, w: 650 }) + k.p(460, 468, L("No real large-model merge. No established capability gain.", "没有真实的大模型合并，没有确立的能力增益。"), 400, { size: 12.5, fill: P.mute });
  return s;
} };
export const f13 = { h: 540, draw(k, L) {
  const P = k.P; let s = "";
  const st = [[L("Versioned input", "版本化输入"), L("data, code, digest", "数据、代码、摘要")], [L("Train or build", "训练或构建"), L("lineage recorded", "记录谱系")], [L("Evaluate", "独立评测"), L("by another party", "由另一方执行")], [L("Approve", "批准"), L("second principal", "第二个主体")], [L("Shadow", "影子"), L("no effect", "不产生影响")], [L("Canary", "金丝雀"), L("small share", "小比例流量")], [L("Production", "生产"), L("observed", "持续观察")]];
  const w = 108; st.forEach(([a, b], i) => { const x = 20 + i * 125.5; s += box(k, x, 60, w, 78, a, b, { nameSize: 13.8, subSize: 12, dark: i === 3, stroke: i === 2 ? P.blue : P.ink, sw: i === 2 ? 1.8 : 1.1, nameFill: i === 2 ? P.blue : undefined }); if (i < 6) s += k.path(`M${x + w + 2} 99H${x + 122}`, { end: "ak" }); });
  s += k.path("M827 58V28H576V56", { end: "ak" }) + k.t(702, 22, L("rollback at any time", "随时可以回滚"), { size: 12.5, fill: P.mute, a: "middle" });
  s += k.path("M325 140V182", { end: "ak" }) + k.path("M450 140V182", { end: "ak" }) + k.rect(264, 186, 248, 40, { fill: P.panel, stroke: P.line }) + k.c(388, 206, L("rejected, recorded, production unchanged", "拒绝、记录，生产不变"), 226, { size: 12.5, w: 600 });
  s += k.path("M774 140V250H74V142", { dash: "6 4", stroke: P.mute, end: "am" }) + k.t(610, 242, L("experience becomes the next proposal", "经验成为下一个提议"), { size: 12.5, fill: P.mute, a: "middle" });
  // evidence plot
  s += k.rect(20, 286, 860, 236, { stroke: P.line }) + k.t(40, 314, L("One recorded run, 27 August 2026", "一次有记录的运行，2026 年 8 月 27 日"), { size: 14, w: 650 }) + k.p(40, 338, L("Qwen3-8B adapter, two cloud nodes with T4 GPUs, 100 steps, 50 evaluation cases.", "Qwen3-8B 适配器，两个 T4 GPU 云节点，100 步，50 道评测题。"), 250, { size: 12.5, fill: P.mute }) + k.p(40, 412, L("The run succeeded. The candidate scored below production and was refused.", "运行成功了。候选得分低于生产版本，因而被拒绝。"), 250, { size: 13, fill: P.ink });
  const X = (v) => 340 + (v - 0.5) / 0.2 * 480; for (let v = 0.5; v < 0.701; v += 0.05) s += k.path(`M${r1(X(v))} 336V462`, { stroke: P.soft, sw: 1 }) + k.t(X(v), 482, v.toFixed(2), { size: 12.5, fill: P.mute, a: "middle" });
  s += k.path(`M${r1(X(0.57))} 400H${r1(X(0.6283))}`, { stroke: P.ink, sw: 1.2 }) + k.circ(X(0.57), 400, 7, { fill: P.white, stroke: P.ink, sw: 2 }) + k.circ(X(0.6283), 400, 7, { fill: P.blue, stroke: P.blue }) + k.t(X(0.57), 376, L("candidate 0.5700", "候选 0.5700"), { size: 13.5, w: 600, a: "middle" }) + k.t(X(0.6283), 376, L("production 0.6283", "生产版本 0.6283"), { size: 13.5, w: 600, a: "middle", fill: P.blue }) + k.t(580, 504, L("score on the evaluation harness (axis starts at 0.50)", "评测框架得分（坐标轴从 0.50 起）"), { size: 12.5, fill: P.mute, a: "middle" });
  return s;
} };
