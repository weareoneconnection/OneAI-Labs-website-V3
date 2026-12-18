// Figures of Version 4.0. Twenty-one are carried from Version 3.0, some with changed labels,
// and twelve are new. The Version 3.0 modules are not modified.
import { pol, arc, r1 } from "./kit.mjs";
import * as A from "./a.mjs";
import * as B from "./b.mjs";
const { box } = A;
// Carry a figure and replace labels. Every replacement must be found once in its language.
const carry = (f, en = [], zh = []) => ({ ...f, draw(k, L) { let s = f.draw(k, L); for (const [a, b] of L(en, zh)) { if (!s.includes(a)) throw new Error(`label not found: ${a}`); s = s.replace(a, b); } return s; } });
export const f01 = A.f01, f05 = A.f03, f06 = A.f04, f08 = A.f05, f09 = A.f06, f10 = A.f07, f11 = A.f08, f12 = A.f09, f15 = A.f12, f16 = A.f13, f22 = B.f17, f26 = B.f19, f27 = B.f20, f29 = B.f21, f30 = B.f22, f32 = B.f24, f33 = B.f25;
export const f20 = carry(B.f15, [["Conjecture 1, as a picture", "H4 and Conjecture 1, as a picture"]], [["猜想 1 的图示", "H4 与猜想 1 的图示"]]);
export const f21 = carry(B.f16, [["Below each stage:", "Below each level:"]], [["各阶段下方：", "各层级下方："]]);
export const f23 = carry(B.f18, [["OneFactory has no implementation.", "OneFactory Ω has no implementation."]], [["OneFactory 没有任何实现。", "OneFactory Ω 没有任何实现。"]]);

// 2 — the landscape: reported progress above, the open question below, one shared gap
export const f02 = { h: 578, draw(k, L) {
  const P = k.P; let s = "";
  const c = [[L("Computing platforms", "计算平台"), "NVIDIA", L("chip, network and library designed as one system", "芯片、网络与程序库作为一个系统设计"), L("cost per verified result", "每个已验证结果的成本")],
    [L("Research automation", "研究自动化"), "OpenAI", L("well-defined research tasks, under human direction", "在人的指导下完成定义明确的研究任务"), L("verifying open-ended research", "开放式研究的验证")],
    [L("Algorithm discovery", "算法发现"), "Google DeepMind", L("search with an automatic evaluator, used in production", "带自动评估器的搜索，已用于生产"), L("work with no automatic evaluator", "没有自动评估器的工作")],
    [L("Personal computing", "个人计算"), "Apple", L("accelerators and models on the device", "设备端的加速器与模型"), L("machines organised by goals", "按目标组织的机器")],
    [L("Embodied intelligence", "具身智能"), L("DeepMind, NVIDIA, Tesla", "DeepMind、NVIDIA、Tesla"), L("whole-body models, early production", "全身模型，早期量产"), L("independent reliability figures", "独立的可靠性数据")],
    [L("Autonomous laboratories", "自主实验室"), L("A-Lab and its critics", "A-Lab 及其批评者"), L("experiments around the clock", "昼夜不停的实验"), L("interpretation that survives review", "经得起审查的解释")]];
  const w = 135; s += k.t(20, 26, L("Reported progress", "已报告的进展"), { size: 14, w: 650 });
  c.forEach(([a, who, got, open], i) => { const x = 20 + i * 145;
    s += k.rect(x, 42, w, 84, { fill: P.ink, stroke: P.ink }) + k.c(x + w / 2, 72, a, w - 10, { size: 14, w: 600, fill: P.white }) + k.c(x + w / 2, 109, who, w - 8, { size: 11.8, fill: "#c3cee2" });
    s += k.rect(x, 126, w, 92, { fill: P.panel, stroke: P.ink }) + k.c(x + w / 2, 172, got, w - 14, { size: 12.5, fill: P.deep });
    s += k.path(`M${x + w / 2} 256V274`, { end: "am", dash: "6 4", stroke: P.mute });
    s += k.rect(x, 278, w, 70, { stroke: P.mute, dash: "5 4" }) + k.c(x + w / 2, 313, open, w - 12, { size: 13, w: 550 });
    s += k.path(`M${x + w / 2} 350V402`, { stroke: P.blue, sw: 1.5, end: "ab" }); });
  s += k.t(20, 247, L("What remains open", "尚未解决的问题"), { size: 14, w: 650 });
  s += k.rect(20, 406, 860, 76, { stroke: P.blue, sw: 2, fill: "#f3f7ff" }) + k.t(450, 438, L("The shared gap: confirmation", "共同的缺口：确认"), { size: 18, w: 650, fill: P.blue, a: "middle" }) + k.t(450, 464, L("by a party that does not benefit from the answer, at the rate at which answers arrive", "由不从答案中受益的一方确认，并跟上答案到来的速度"), { size: 13.2, a: "middle" });
  s += k.p(20, 512, L("A map of questions, not a ranking. Most progress is reported by the organisation concerned, and OneAI Labs has reproduced none of it. Sources and dates are given in Table 3.1 and Appendix G.", "这是问题的地图，不是排名。多数进展由所述机构自行报告，OneAI Labs 没有复现其中任何一项。来源与日期见表 3.1 与附录 G。"), 850, { size: 12.5, fill: P.mute });
  return s;
} };

// 3 — Autonomous Intelligence Genesis: who supplies what, what is created, where each hypothesis applies
export const f03 = { h: 640, legend: "VIRL", draw(k, L) {
  const P = k.P; let s = "";
  const h = (x, y, n) => k.rect(x - 15, y - 10, 30, 20, { fill: P.blue, stroke: P.blue, r: 10 }) + k.t(x, y + 4.5, n, { size: 12.5, w: 650, fill: P.white, a: "middle" });
  s += k.rect(20, 190, 128, 190, { fill: P.panel, stroke: P.ink }) + k.c(84, 222, L("People", "人"), 110, { size: 17, w: 650 });
  [L("purpose", "目的"), L("authority", "权限"), L("final judgement", "最终判断")].forEach((a, i) => (s += k.t(84, 264 + i * 30, a, { size: 13.5, a: "middle", fill: P.deep })));
  s += k.path("M150 285H196", { end: "ak", sw: 1.6 });
  s += k.rect(200, 120, 290, 330, { stroke: P.ink, sw: 1.8 }) + k.t(216, 146, L("Governed infrastructure", "受治理的基础设施"), { size: 15, w: 650 });
  const d = [L("Cognition", "认知"), L("Knowledge", "知识"), L("Computation", "计算"), L("Optimisation", "优化"), L("Regeneration", "再生"), L("Manufacture", "制造")], nm = ["OneMind", "OneField", "OneGPU", "OneYi", "AI Recycle OS", "OneForge"];
  d.forEach((a, i) => (s += box(k, 216 + (i % 2) * 133, 168 + Math.floor(i / 2) * 78, 125, 66, a, nm[i], { nameSize: 14.5, subSize: 12 })));
  s += k.t(345, 428, L("one organised whole, judged at equal budget", "一个有组织的整体，以相等预算评判"), { size: 12.5, a: "middle", fill: P.mute }) + h(466, 141, "H1") + h(341, 246, "H2");
  s += k.path("M492 285H536", { end: "ak", sw: 1.6 });
  const ob = [[L("Knowledge and science", "知识与科学"), "R"], [L("Algorithms", "算法"), "R"], [L("Software and digital assets", "软件与数字资产"), "I"], [L("Models", "模型"), "R"], [L("Kernels and architecture", "计算核与架构"), "V"], [L("Operating systems", "操作系统"), "I"], [L("Autonomous manufacturing", "自主制造"), "R"], [L("Computers and hardware", "计算机与硬件"), "R"], [L("Robots", "机器人"), "L"], [L("Industrial production", "工业生产"), "L"]];
  s += k.t(540, 106, L("Ten objects of creation", "十类创造对象"), { size: 15, w: 650 });
  ob.forEach(([a, t], i) => { const y = 120 + i * 33 + (i > 6 ? 14 : 0); s += k.rect(540, y, 230, 27, { fill: i > 6 ? P.panel : P.white, stroke: i > 6 ? P.mute : P.ink }) + k.tag(556, y + 13.5, t) + k.t(570, y + 18, a, { size: 13.2, w: 550 }); });
  s += k.path("M540 358H770", { stroke: P.blue, sw: 1.2, dash: "5 4" }) + h(790, 358, "H5") + k.t(812, 344, L("digital", "数字"), { size: 12, fill: P.mute }) + k.t(812, 381, L("physical", "物理"), { size: 12, fill: P.mute });
  // verifier above
  s += k.rect(200, 22, 570, 48, { stroke: P.blue, sw: 2, fill: P.white }) + k.t(485, 52, L("Independent verification, outside the system it judges", "独立验证，位于被评判的系统之外"), { size: 15.5, w: 650, fill: P.blue, a: "middle" }) + h(790, 46, "H4");
  s += k.path("M345 118V74", { stroke: P.blue, sw: 1.5, end: "ab" }) + k.path("M720 112V74", { stroke: P.blue, sw: 1.5, end: "ab" }) + k.path("M198 46H84V186", { stroke: P.blue, sw: 1.5, end: "ab" }) + k.t(100, 38, L("verdicts", "判定"), { size: 12.5, fill: P.blue });
  // replacement arc
  s += k.path("M655 470V520H345V454", { stroke: P.ink, sw: 2, end: "ak", dash: "7 5" }) + h(500, 520, "H3") + k.t(500, 556, L("a created part may replace an old one, after verification, approval and replication", "经验证、批准与复现之后，新造的部件可以替换旧的部件"), { size: 13.5, w: 600, a: "middle" });
  s += k.t(500, 578, L("This return has not been demonstrated.", "这一返回过程尚未得到演示。"), { size: 12.8, a: "middle", fill: P.mute });
  s += k.t(20, 622, L("Marks show the most advanced OneAI Labs evidence for any part of each object, not for the object as a whole.", "标记表示 OneAI Labs 在该类对象的任一部分上所达到的最高证据等级，而不代表整个对象。"), { size: 12.3, fill: P.mute });
  return s;
} };

// 4 — six dimensions, what they supply to one another, and shared limits
export const f04 = { h: 600, draw(k, L) {
  const P = k.P, cx = 300, cy = 290, R = 190; let s = "";
  const n = [[L("Cognitive", "认知智能"), "OneMind"], [L("Generative and manufacturing", "生成与制造智能"), "AI Recycle · OneForge"], [L("Evolutionary", "进化智能"), L("the governed loop", "受治理的闭环")], [L("Knowledge", "知识智能"), "OneField"], [L("Optimization", "优化智能"), "OneYi"], [L("Computing", "计算智能"), "OneGPU"]];
  const at = n.map((_, i) => pol(cx, cy, R, -90 + i * 60)), bw = 156, bh = 72;
  const edge = (i, j, o = {}) => { const [a, b] = [at[i], at[j]], dx = b[0] - a[0], dy = b[1] - a[1], f = Math.min((bw / 2 + 5) / Math.abs(dx || 1e-9), (bh / 2 + 5) / Math.abs(dy || 1e-9)), off = o.off || 0, d = Math.hypot(dx, dy), ox = (-dy / d) * off, oy = (dx / d) * off; return k.path(`M${r1(a[0] + dx * f + ox)} ${r1(a[1] + dy * f + oy)}L${r1(b[0] - dx * f + ox)} ${r1(b[1] - dy * f + oy)}`, { end: "ak", sw: 1.4, ...o }); };
  s += k.circ(cx, cy, 262, { stroke: P.line, dash: "2 5" });
  s += edge(3, 0) + edge(5, 0) + edge(5, 4, { off: 7 }) + edge(4, 5, { off: 7 }) + edge(3, 4) + edge(0, 1) + edge(5, 1) + edge(3, 1) + edge(4, 1) + edge(1, 2) + edge(2, 3, { stroke: P.blue, sw: 2.2, end: "ab" });
  n.forEach(([a, b], i) => { const [x, y] = at[i]; s += box(k, x - bw / 2, y - bh / 2, bw, bh, a, b, { nameSize: 14, subSize: 12, stroke: i === 2 ? P.blue : P.ink, sw: i === 2 ? 2 : 1.2, nameFill: i === 2 ? P.blue : undefined }); });
  s += k.t(cx, 576, L("shared limits: energy · money · human judgement", "共同的限度：能量 · 资金 · 人的判断力"), { size: 13, fill: P.mute, a: "middle" });
  const x = 600; s += k.t(x, 46, L("How to read the arrows", "箭头的含义"), { size: 14.5, w: 650 }) + k.path(`M${x} 70h44`, { end: "ak", sw: 1.4 }) + k.t(x + 56, 75, L("supplies, and can hold back", "提供支持，也可能形成牵制"), { size: 13 }) + k.path(`M${x} 96h44`, { end: "ab", stroke: P.blue, sw: 2.2 }) + k.t(x + 56, 101, L("verified results only", "仅限经验证的结果"), { size: 13 });
  s += k.path(`M${x} 126H880`, { stroke: P.line });
  const q = [[L("Dependency", "依赖"), L("a weak dimension holds back the others", "薄弱的维度牵制其他维度")], [L("Feedback", "反馈"), L("outcomes return as knowledge once verified", "结果经验证后作为知识返回")], [L("Limits", "限度"), L("a gain paid for elsewhere is a transfer", "由别处付出代价的增益只是转移")], [L("Transfer", "迁移"), L("help elsewhere is measured, not assumed", "对别处的帮助要靠测量，不能假定")], [L("System gain", "系统增益"), "S(i, j) = ΔY(i, j) − ΔY(i) − ΔY(j)"]];
  q.forEach(([a, b], i) => { const y = 160 + i * 62; s += k.t(x, y, a, { size: 14.5, w: 600, fill: i === 4 ? P.blue : P.ink }) + k.p(x, y + 21, b, 280, { size: i === 4 ? 12.8 : 13, fill: P.mute }); });
  s += k.rect(x, 478, 280, 84, { fill: P.panel, stroke: "none" }) + k.p(x + 14, 502, L("An engineering framework proposed by OneAI Labs, not a law of intelligence. S has not been measured.", "这是 OneAI Labs 提出的工程框架，不是智能的定律。S 尚未测量过。"), 254, { size: 12.8, fill: P.deep });
  return s;
} };

// 7 — what each engine gives to each other engine, with the state of the connection
export const f07 = { h: 590, legend: "VIPL", draw(k, L) {
  const P = k.P; let s = ""; const x0 = 132, y0 = 78, w = 125, h = 76;
  const n = ["OneMind", "OneField", "OneGPU", "OneYi", "AI Recycle OS", "OneForge"], role = [L("cognition", "认知"), L("knowledge", "知识"), L("computation", "计算"), L("optimisation", "优化"), L("regeneration", "再生"), L("manufacture", "制造")];
  const m = { "0,1": [L("what was learned", "所学到的内容"), "L"], "0,3": [L("hypotheses to test", "待检验的假设"), "L"], "0,4": [L("described needs", "写明的需要"), "L"], "0,5": [L("experiment plans", "实验计划"), "L"], "1,0": [L("scoped context", "限定范围的上下文"), "I"], "1,3": [L("earlier searches", "以往的搜索"), "L"], "1,4": [L("assets and rights", "资产与权利"), "L"], "1,5": [L("approved evidence", "经批准的证据"), "V"], "2,0": [L("checked inference", "可核对的推理"), "L"], "2,3": [L("measurements", "测量结果"), "I"], "2,5": [L("training runtime", "训练运行时"), "P"], "3,2": [L("configurations", "配置"), "I"], "3,5": [L("recipes", "训练方案"), "P"], "4,0": [L("reusable tools", "可复用的工具"), "L"], "4,5": [L("candidates, passports", "候选与护照"), "P"], "5,0": [L("specialised models", "专业模型"), "L"], "5,1": [L("lineage, results", "谱系与结果"), "L"], "5,4": [L("retired versions", "退役的版本"), "L"] };
  s += k.t(20, 24, L("gives  ↓", "给出方 ↓"), { size: 13, w: 600, fill: P.mute }) + k.t(x0, 24, L("receives  →", "接收方 →"), { size: 13, w: 600, fill: P.mute });
  n.forEach((a, i) => { s += k.c(x0 + i * w + w / 2, 54, a, w - 6, { size: 14, w: 650 }) + k.t(20, y0 + i * h + 36, a, { size: 14, w: 650 }) + k.t(20, y0 + i * h + 54, role[i], { size: 12, fill: P.mute }); });
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const x = x0 + j * w, y = y0 + i * h, c = m[`${i},${j}`];
    if (i === j) s += k.rect(x, y, w, h, { fill: "#dde5f0", stroke: P.line, r: 0 });
    else if (!c) s += k.rect(x, y, w, h, { fill: P.white, stroke: P.line, r: 0 });
    else { const V = c[1] === "V"; s += k.rect(x, y, w, h, { fill: V ? "#e6eeff" : c[1] === "I" ? P.soft : P.white, stroke: P.line, r: 0 }) + k.tag(x + 14, y + 15, c[1]) + k.c(x + w / 2, y + 45, c[0], w - 14, { size: 12.8, w: V || c[1] === "I" ? 600 : 400, fill: c[1] === "L" ? P.mute : P.ink }); } }
  s += k.t(20, 560, L("Four of eighteen exchanges have code, and one has carried a production record. An empty cell means no exchange is intended.", "十八种交换中有四种已有代码，其中一种传送过生产记录。空格表示不打算设置交换。"), { size: 12.8, fill: P.mute });
  return s;
} };

// 13 — from software engine to silicon: the OneChip route
export const f13 = { top: 26, h: 470, legend: "VRL", draw(k, L) {
  const P = k.P; let s = "";
  const st = [[L("Software engine", "软件引擎"), "V"], [L("Micro- architecture", "微架构"), "R"], [L("Register- transfer design", "寄存器传输级设计"), "R"], [L("Functional verification", "功能验证"), "R"], [L("Generic synthesis", "通用综合"), "R"], [L("Timing, power and area", "时序、功耗与面积"), "L"], [L("FPGA prototype", "FPGA 原型"), "L"], [L("Physical design", "物理设计"), "L"], [L("Tape-out, packaging", "流片与封装"), "L"], [L("Drivers and supply", "驱动与供应链"), "L"]];
  const w = 82, x0 = 24; st.forEach(([a, t], i) => { const x = x0 + i * (w + 4), top = 250 - i * 17, on = t !== "L"; s += k.rect(x, top, w, 330 - top, { fill: i === 0 ? P.blue : on ? P.ink : P.white, stroke: on ? "none" : P.faint, dash: on ? undefined : "2 3", r: 0 }) + k.c(x + w / 2, 292, a, w - 8, { size: 12, w: 600, fill: on ? P.white : P.mute }) + k.t(x + w / 2, top + 20, String(i + 1), { size: 13, a: "middle", w: 600, fill: on ? P.white : P.mute, mono: true }); });
  s += k.path("M24 346H450", { stroke: P.ink, sw: 1.4 }) + k.t(24, 368, L("Touched by OneGPU, in software and simulation", "OneGPU 已触及，限于软件与仿真"), { size: 13, w: 600 });
  s += k.path("M454 346H880", { stroke: P.faint, sw: 1.4, dash: "2 4" }) + k.t(454, 368, L("OneChip: no evidence yet, and none of it is software", "OneChip：尚无证据，而且都不是软件工作"), { size: 13, fill: P.mute });
  s += k.path("M60 150C240 70 560 40 838 60", { stroke: P.blue, sw: 1.3, end: "ab", dash: "6 4" }) + k.t(250, 58, L("workload knowledge informs the design", "对工作负载的理解指引设计"), { size: 13, fill: P.blue, a: "middle" });
  s += k.path("M838 396C560 424 240 424 62 398", { stroke: P.mute, sw: 1.3, end: "am", dash: "6 4" }) + k.t(450, 440, L("measured energy and cost return to the software (co-design, long-term)", "实测能耗与成本反馈给软件（协同设计，长期研究）"), { size: 13, fill: P.mute, a: "middle" });
  return s;
} };

// 14 — OneComputer Ω, L7 to L1
export const f14 = { h: 610, concept: true, draw(k, L) {
  const P = k.P; let s = "";
  const la = [["L7", L("Human Interface", "人机界面"), L("language, gesture, vision, quiet", "语言、手势、视觉、安静")], ["L6", "TheOne", L("goals, authority, scheduling, recovery", "目标、权限、调度、恢复")], ["L5", "OneMind + OneField", L("cognition and governed knowledge", "认知与受治理的知识")], ["L4", "AI Recycle OS + OneForge", L("capabilities assembled, trained, evaluated", "能力的组装、训练与评测")], ["L3", "OneYi", L("search within approved limits", "在批准的范围内搜索")], ["L2", "OneGPU + OneIR + OneISA", L("meaning, compilation, precision, execution", "含义、编译、精度、执行")], ["L1", "OneChip", L("commercial processors first; specialised if justified", "先用商用处理器，确有理由再专用化")]];
  const cx = 250, hw = 190, hh = 56, th = 13;
  for (let i = 6; i >= 0; i--) { const y = 84 + i * 66 + (i > 1 ? 24 : 0), top = i === 1 ? P.ink : i === 6 ? P.soft : P.white;
    s += `<path d="M${cx - hw} ${y}v${th}L${cx} ${y + hh + th}L${cx + hw} ${y + th}v${-th}" fill="${i === 1 ? "#1c2c50" : P.soft}" stroke="${P.ink}" stroke-width="1"/><path d="M${cx} ${y - hh}L${cx + hw} ${y}L${cx} ${y + hh}L${cx - hw} ${y}Z" fill="${top}" fill-opacity="${i === 1 ? 1 : 0.96}" stroke="${P.ink}" stroke-width="1"/><path d="M${cx} ${y + hh}v${th}" stroke="${P.ink}" stroke-width="1"/>`;
    if (i === 0) for (const q of [0.35, 0.62, 0.86]) s += k.path(`M${cx} ${y - hh * q}L${cx + hw * q} ${y}L${cx} ${y + hh * q}L${cx - hw * q} ${y}Z`, { stroke: P.line, sw: 0.9 });
    if (i === 1) s += k.path(`M${cx} ${y - 18}L${cx + 60} ${y}L${cx} ${y + 18}L${cx - 60} ${y}Z`, { stroke: "#8fb1ff", sw: 0.9 });
    if (i === 6) for (let a = -4; a <= 4; a++) { const u = a / 5; s += k.path(`M${r1(cx + u * hw * 0.5 - hw * 0.46)} ${r1(y + u * hh * 0.5 + hh * 0.46)}L${r1(cx + u * hw * 0.5 + hw * 0.46)} ${r1(y + u * hh * 0.5 - hh * 0.46)}`, { stroke: P.line, sw: 0.9 }); }
    const ly = y + 2; s += k.path(`M${cx + hw + 4} ${ly}H490`, { stroke: P.line, sw: 1 }) + k.t(500, ly - 3, la[i][0], { size: 14, w: 650, fill: P.blue, mono: true }) + k.t(532, ly - 3, la[i][1], { size: 15.5, w: 600 }) + k.t(532, ly + 16, la[i][2], { size: 12.8, fill: P.mute }); }
  s += k.path("M30 199H872", { stroke: P.blue, sw: 1.8, dash: "8 4" }) + k.t(872, 191, L("isolation boundary: all below is a guest", "隔离边界：其下的一切都是访客"), { size: 12.8, w: 600, fill: P.blue, a: "end" });
  s += k.path("M30 250V560", { end: "ak", sw: 1.3 }) + k.t(22, 405, L("goals, authority", "目标、权限"), { size: 12.5, a: "middle", rot: -90, fill: P.mute }) + k.path("M46 560V250", { end: "ab", stroke: P.blue, sw: 1.5 }) + k.t(62, 586, L("measurements, evidence rise", "测量与证据上行"), { size: 12.5, fill: P.blue }).replace('x="62"', 'x="30"');
  return s;
} };

// 17 — Model Genesis: seven kinds of combination, and the path of research
export const f17 = { h: 560, legend: "IRL", draw(k, L) {
  const P = k.P; let s = "";
  const a = [[L("Routing", "路由"), L("who answers", "由谁作答"), "I"], [L("Collaboration", "协作"), L("several discuss", "多个讨论"), "I"], [L("Knowledge fusion", "知识融合"), L("what they read", "阅读什么"), "I"], [L("Distillation", "蒸馏"), L("learn from outputs", "从输出中学"), "R"], [L("Weight merging", "权重合并"), L("combine parameters", "结合参数"), "R"], [L("Architecture recombination", "架构重组"), L("join designs", "拼接设计"), "L"], [L("New training", "全新训练"), L("a new network", "新的网络"), "R"]];
  const w = 114; a.forEach(([n, b, t], i) => { const x = 20 + i * 122 + (i > 2 ? 14 : 0); s += k.rect(x, 74, w, 102, { fill: i < 3 ? P.panel : P.white, stroke: i < 3 ? P.mute : P.ink, sw: i < 3 ? 1 : 1.3 }) + k.tag(x + w - 12, 86, t) + k.c(x + w / 2, 116, n, w - 14, { size: 13.5, w: 600 }) + k.c(x + w / 2, 153, b, w - 8, { size: 12, fill: P.mute }); });
  s += k.path("M20 58H378", { stroke: P.mute, sw: 1.3 }) + k.t(20, 46, L("Arranges existing models: no new model", "安排已有模型：不产生新模型"), { size: 14, w: 650, fill: P.mute }) + k.path("M400 58H880", { stroke: P.blue, sw: 1.8 }) + k.t(400, 46, L("Creates a model: new parameters", "创造模型：产生新的参数"), { size: 14, w: 650, fill: P.blue });
  s += k.path("M640 180V214", { end: "ak", sw: 1.5 }) + k.t(20, 218, L("The research path, always in this order", "研究路径，始终按此次序"), { size: 14, w: 650 });
  const p = [[L("Describe", "描述"), L("gene record: origin, licence, abilities, faults", "基因记录：来源、许可、能力、缺陷")], [L("Map", "映射"), L("ability measured by field", "逐个领域测量能力")], [L("Match", "匹配"), L("ancestry, vocabulary, representation", "谱系、词表、表征")], [L("Combine", "结合"), L("distil, adapt, merge, at equal budget", "蒸馏、适配、合并，预算相等")], [L("Evaluate", "评测"), L("target, general ability, safety", "目标领域、通用能力、安全")], [L("Decide", "决定"), L("a person approves or refuses", "由人批准或拒绝")]];
  p.forEach(([n, b], i) => { const x = 20 + i * 146, v = i === 4; s += k.rect(x, 234, 130, 104, { stroke: v ? P.blue : P.ink, sw: v ? 2 : 1.2, fill: i === 5 ? P.ink : P.white }) + k.t(x + 12, 260, `${i + 1}\u2002${n}`, { size: 14.5, w: 650, fill: v ? P.blue : i === 5 ? P.white : P.ink }) + k.p(x + 12, 283, b, 110, { size: 12.5, fill: i === 5 ? "#c3cee2" : P.mute }); if (i < 5) s += k.path(`M${x + 132} 286H${x + 143}`, { end: "ak" }); });
  s += k.path("M815 340V376H85V342", { dash: "6 4", stroke: P.mute, end: "am" }) + k.t(450, 396, L("refusals return as knowledge", "拒绝的结果作为知识返回"), { size: 12.8, a: "middle", fill: P.mute });
  s += k.rect(20, 424, 860, 90, { fill: P.panel, stroke: "none" }) + k.t(36, 450, L("Where OneAI Labs stands", "OneAI Labs 的现状"), { size: 14, w: 650 }) + k.p(36, 472, L("Adapters have been trained, and one was refused because it scored below production. Weight arithmetic has run on small synthetic tensors only. No real large models have been merged, and no distilled student has been validated.", "训练过适配器，其中一个因得分低于生产版本而被拒绝。权重算术只在小型合成张量上运行过。没有合并过真实的大模型，也没有经验证的蒸馏学生模型。"), 830, { size: 12.8, fill: P.deep });
  return s;
} };

// 18 — the Generation Test with its control arm
export const f18 = { h: 590, draw(k, L) {
  const P = k.P; let s = "";
  const infra = (x, y, name, part, on, sub) => { let g = k.rect(x, y, 190, 118, { stroke: P.ink, sw: 1.6 }) + k.t(x + 12, y + 24, name, { size: 15, w: 650 }); for (let i = 0; i < 6; i++) { const px = x + 14 + (i % 3) * 56, py = y + 36 + Math.floor(i / 3) * 36, me = i === 4; g += k.rect(px, py, 50, 30, { fill: me ? (on ? P.blue : P.ink) : P.panel, stroke: me ? (on ? P.blue : P.ink) : P.line }) + (me ? k.t(px + 25, py + 21, part, { size: 15, w: 650, fill: P.white, a: "middle" }) : ""); } return g + k.t(x + 95, y + 138, sub, { size: 12.5, a: "middle", fill: P.mute }); };
  s += k.rect(20, 18, 860, 44, { fill: P.ink, stroke: P.ink }) + k.t(450, 46, L("Before anything is made: freeze the tasks, the budget, the authority and the verifier", "制造任何东西之前：冻结任务、预算、权限与验证者"), { size: 14.5, w: 600, fill: P.white, a: "middle" });
  s += infra(20, 96, L("Infrastructure I", "基础设施 I"), "A", false, L("contains part A", "含有部件 A"));
  s += infra(20, 276, "I′", "B", true, L("part A replaced by B", "部件 A 换成 B"));
  s += k.path("M212 130C252 130 252 180 230 208", { stroke: P.ink, sw: 1.5, dash: "6 4" }) + k.path("M230 208C216 232 200 248 180 270", { stroke: P.ink, sw: 1.5, dash: "6 4", end: "ak" }) + k.p(262, 196, L("takes part in making B", "参与制造 B"), 112, { size: 12.8, w: 600 });
  s += k.rect(20, 452, 190, 64, { stroke: P.mute, dash: "5 4" }) + k.c(115, 484, L("Control: the same people and budget, without I", "对照：同一批人与预算，不使用 I"), 176, { size: 12.8, w: 550, fill: P.deep });
  s += k.path("M212 155H392", { end: "ak" }) + k.path("M212 335H392", { end: "ak" }) + k.path("M212 484C330 484 320 372 392 366", { end: "am", dash: "6 4", stroke: P.mute });
  s += k.rect(396, 110, 128, 290, { fill: P.panel, stroke: P.ink }) + k.c(460, 160, L("Frozen tasks", "冻结的任务"), 112, { size: 15, w: 650 }) + k.c(460, 216, L("same total budget for every arm", "各组总预算相同"), 108, { size: 13, fill: P.mute }) + k.c(460, 306, L("failures stay in the denominator", "失败留在分母中"), 108, { size: 13, fill: P.mute });
  s += k.path("M526 255H566", { stroke: P.blue, sw: 1.8, end: "ab" });
  s += k.rect(570, 170, 142, 170, { stroke: P.blue, sw: 2 }) + k.c(641, 210, L("Independent verifier", "独立验证者"), 128, { size: 15, w: 650, fill: P.blue }) + k.c(641, 262, "Y(I′) > Y(I) ?", 130, { size: 14.5, w: 600 }) + k.c(641, 306, L("from raw evidence", "依据原始证据"), 126, { size: 12.8, fill: P.mute });
  s += k.path("M714 228H742", { stroke: P.blue, sw: 1.8, end: "ab" }) + k.rect(746, 170, 134, 112, { stroke: P.blue, sw: 2, fill: "#f3f7ff" }) + k.c(813, 200, L("Second party repeats it", "第二方复现"), 120, { size: 14, w: 650, fill: P.blue }) + k.c(813, 252, L("one generation", "通过一代"), 120, { size: 14, w: 600 });
  s += k.path("M641 342V400", { end: "ak" }) + k.rect(570, 404, 310, 50, { fill: P.panel, stroke: P.line }) + k.c(725, 429, L("not better, or not replicated: recorded, A stays", "没有更好，或未能复现：记录在案，保留 A"), 290, { size: 13, w: 550 });
  s += k.p(370, 490, L("H3 also asks that B be better than what the control made. One pass would establish one improvement for one class of goals.", "H3 还要求 B 优于对照组造出的部件。通过一次，只能确立对某一类目标的一次改进。"), 510, { size: 13, fill: P.deep });
  s += k.t(20, 562, L("No OneAI Labs system has passed this test.", "没有任何 OneAI Labs 系统通过这项检验。"), { size: 14, w: 650 });
  return s;
} };

// 19 — the twelve-step manufacturing loop with three contents
export const f19 = { h: 660, legend: "P", draw(k, L) {
  const P = k.P, cx = 450, cy = 322, R = 225; let s = "";
  const n = [[L("Real need and failure", "真实需求与失败反馈"), L("from use", "来自使用")], ["TheOne", L("goal, budget, authority", "目标、预算、权限")], ["OneMind", L("cause and remedy", "原因与对策")], ["OneField", L("earlier attempts", "以往的尝试")], ["AI Recycle OS", L("existing assets, rights", "已有资产与权利")], ["OneForge", L("candidates, frozen test", "候选与冻结的评测")], ["OneGPU", L("runs and measures", "执行与测量")], ["OneYi", L("directs the trials", "引导试验")], [L("Independent verification", "独立验证"), L("from raw evidence", "依据原始证据")], [L("Human authorisation", "人类授权"), L("approve or refuse", "批准或拒绝")], [L("Controlled release", "受控发布"), L("shadow, canary, way back", "影子、金丝雀、退路")], [L("Operational feedback", "运行反馈"), L("whatever its sign", "无论正负")]];
  n.forEach(([a, b], i) => { const ang = -90 + i * 30, [x, y] = pol(cx, cy, R, ang); s += k.path(arc(cx, cy, R, ang + 7.5, ang + 23), { dash: "6 4", stroke: P.mute, end: "am", sw: 1.5 });
    const v = i === 8, h = i === 9; s += k.circ(x, y, 21, { fill: h ? P.ink : P.white, stroke: v ? P.blue : P.ink, sw: v ? 2.4 : 1.3 }) + k.t(x, y + 5, i + 1, { size: 14.5, w: 650, a: "middle", fill: h ? P.white : v ? P.blue : P.ink });
    const c = Math.cos((ang * Math.PI) / 180), an = Math.abs(c) < 0.2 ? "middle" : c > 0 ? "start" : "end", lx = an === "middle" ? x : x + Math.sign(c) * 31, ly = an === "middle" ? (i === 0 ? y - 46 : y + 40) : y - 2; s += k.t(lx, ly, a, { size: 14.5, w: 600, a: an, fill: v ? P.blue : P.ink }) + k.t(lx, ly + 18, b, { size: 12.4, a: an, fill: P.mute }); });
  s += k.t(cx, cy - 92, L("Three contents, one loop", "三种内容，同一个闭环"), { size: 14.5, w: 650, a: "middle" });
  [[L("Software Genesis", "软件创生"), L("programs with history", "带有历史的程序")], [L("Model Genesis", "模型创生"), L("specialised ability", "专业能力")], [L("Computing Genesis", "计算创生"), L("the substrate itself", "计算基底本身")]].forEach(([a, b], i) => (s += k.rect(cx - 105, cy - 72 + i * 58, 210, 50, { fill: P.panel, stroke: P.line }) + k.t(cx, cy - 50 + i * 58, a, { size: 14.5, w: 600, a: "middle" }) + k.t(cx, cy - 32 + i * 58, b, { size: 12.4, fill: P.mute, a: "middle" })));
  s += k.t(cx, 644, L("The parts exist separately. The complete cycle is planned and has never run.", "各部分已分别存在。完整周期仍属计划，从未运行过。"), { size: 12.8, fill: P.mute, a: "middle" });
  return s;
} };

// 24 — the digital–physical loop
export const f24 = { h: 500, concept: true, draw(k, L) {
  const P = k.P; let s = ""; const A0 = [275, 225], B0 = [625, 225], R = 150;
  const mid = 450;
  s += k.path(`M${mid} 225C${mid - 60} 120 ${A0[0] + 60} 75 ${A0[0]} 75C150 75 125 160 125 225C125 290 150 375 ${A0[0]} 375C${A0[0] + 60} 375 ${mid - 60} 330 ${mid} 225C${mid + 60} 120 ${B0[0] - 60} 75 ${B0[0]} 75C750 75 775 160 775 225C775 290 750 375 ${B0[0]} 375C${B0[0] - 60} 375 ${mid + 60} 330 ${mid} 225`, { stroke: P.soft, sw: 26 });
  s += `<path d="M${A0[0]} 375C${A0[0] + 60} 375 ${mid - 60} 330 ${mid} 225C${mid + 60} 120 ${B0[0] - 60} 75 ${B0[0]} 75" fill="none" stroke="${P.ink}" stroke-width="1.6" stroke-dasharray="2 5" stroke-linecap="round"/><path d="M${B0[0]} 375C${B0[0] - 60} 375 ${mid + 60} 330 ${mid} 225C${mid - 60} 120 ${A0[0] + 60} 75 ${A0[0]} 75" fill="none" stroke="${P.blue}" stroke-width="1.8" stroke-dasharray="2 5" stroke-linecap="round"/><path d="M${A0[0]} 75C150 75 125 160 125 225C125 290 150 375 ${A0[0]} 375M${B0[0]} 75C750 75 775 160 775 225C775 290 750 375 ${B0[0]} 375" fill="none" stroke="${P.ink}" stroke-width="1.6" stroke-dasharray="2 5" stroke-linecap="round"/>`;
  const nd = (x, y, n, a, o = {}) => k.rect(x - 68, y - 24, 136, 48, { fill: o.dark ? P.ink : P.white, stroke: o.blue ? P.blue : P.ink, sw: o.blue ? 2 : 1.3 }) + k.c(x, y, `${n}\u2002${a}`, 128, { size: 13.5, w: 600, fill: o.dark ? P.white : o.blue ? P.blue : P.ink });
  s += nd(125, 206, 1, L("Digital intelligence", "数字智能")) + nd(125, 290, 2, L("Research and design", "研究与设计")) + nd(275, 375, 3, L("Simulation", "仿真"));
  s += nd(625, 75, 4, L("Physical execution", "物理执行"), { dark: 1 }) + nd(775, 225, 5, L("Real feedback", "真实反馈")) + nd(625, 375, 6, L("Independent verification", "独立验证"), { blue: 1 });
  s += nd(290, 75, 7, L("Knowledge", "知识")) + nd(125, 122, 8, L("Improvement", "改进"));
  s += k.path("M450 20V150M450 300V430", { stroke: P.blue, sw: 1.8, dash: "8 4" }) + k.rect(398, 206, 104, 38, { fill: P.white, stroke: "none" }) + k.c(450, 225, L("only a few forms cross", "少数形态越过"), 96, { size: 12.5, w: 600, fill: P.deep });
  s += k.t(434, 34, L("digital: minutes, reversible", "数字：以分钟计，可撤回"), { size: 12.8, a: "end", fill: P.mute }) + k.t(466, 34, L("physical: days, not reversible", "物理：以天计，不可撤回"), { size: 12.8, fill: P.mute });
  s += k.p(20, 452, L("The line in the middle is a safety boundary: approval by a person, bounded commands, independent protection and an emergency stop. H5 asks whether the left half can predict the right half.", "中间的界线是安全边界：由人批准、指令有界、独立保护与紧急停止。H5 追问左半环能否预测右半环。"), 860, { size: 13, fill: P.deep });
  return s;
} };

// 25 — three industries on one foundation, each with a judge of its own
export const f25 = { h: 530, legend: "IR", draw(k, L) {
  const P = k.P; let s = "";
  const c = [["OneVideo", L("long-form video", "长篇视频制作"), L("audience and client", "观众与客户")], ["OneAI Construction", L("Construction OS · Construction Twin", "Construction OS · Construction Twin"), L("inspector and building", "检验人员与建筑")], ["OneAI Trading OS", L("market research, simulated by default", "市场研究，默认模拟"), L("the market, after costs", "扣除成本后的市场")]];
  c.forEach(([a, b, j], i) => { const x = 130 + i * 254; s += k.rect(x, 20, 240, 44, { stroke: P.blue, sw: 1.8, fill: "#f3f7ff" }) + k.c(x + 120, 42, j, 226, { size: 13.5, w: 600, fill: P.blue }) + k.path(`M${x + 120} 106V68`, { stroke: P.blue, sw: 1.6, end: "ab" }) + box(k, x, 110, 240, 76, a, b, { dark: 1, nameSize: 16.5, subSize: 12.8 }); for (const dx of [60, 180]) s += k.path(`M${x + dx} 222V190`, { end: "am", stroke: P.mute, dash: "6 4" }); });
  const lab = (y, a) => k.p(20, y, a, 100, { size: 13, w: 650 }); s += lab(38, L("Judge outside", "外部裁判")) + lab(142, L("First-party industry", "自营行业")) + lab(250, L("Shared foundation", "共享基础"));
  const r = [[L("Goals and authority", "目标与权限"), "TheOne", "I"], [L("Knowledge and consent", "知识与同意"), "OneField", "I"], [L("Cognition", "认知"), "OneMind", "R"], [L("Models and cost", "模型与成本"), "OneAI Core", "I"], [L("Missions and action", "使命与行动"), "OneMission · OneClaw", "I"], [L("Optimisation", "优化"), "OneYi", "R"], [L("Capabilities", "能力"), "AI Recycle · OneForge", "R"], [L("Verification", "验证"), L("Independent Verifier", "独立验证器"), "I"]];
  s += k.rect(130, 226, 748, 168, { fill: P.panel, stroke: P.ink });
  r.forEach(([a, b, t], i) => { const x = 142 + (i % 4) * 183, y = 240 + Math.floor(i / 4) * 74; s += k.rect(x, y, 175, 64, { fill: P.white, stroke: P.line }) + k.tag(x + 161, y + 50, t) + k.t(x + 12, y + 28, a, { size: 13.5, w: 600 }) + k.t(x + 12, y + 48, b, { size: 12.2, fill: P.mute }); });
  s += k.path("M504 396V426", { end: "am", stroke: P.mute, dash: "6 4" }) + k.rect(130, 430, 748, 40, { stroke: P.mute, dash: "5 4" }) + k.c(504, 450, L("further industries, built with partners who carry domain responsibility", "更多行业，由承担领域责任的伙伴共同建造"), 720, { size: 13.2, w: 550, fill: P.deep });
  s += k.p(20, 496, L("Dashed lines are the design. Marks show the state of each shared service, not of its use in each industry. The degree of actual reuse has not been measured.", "虚线表示设计。标记表示各项共享服务自身的状态，不表示它在每个行业中的使用情况。实际复用程度尚未测量。"), 860, { size: 12.6, fill: P.mute });
  return s;
} };

// 28 — human authorisation and the independent safety boundary
export const f28 = { h: 560, draw(k, L) {
  const P = k.P; let s = "";
  s += box(k, 20, 150, 140, 130, L("Responsible person", "负责人"), L("grants, refuses, takes over, stops", "授予、拒绝、接管、停止"), { fill: P.panel, nameSize: 16, subSize: 13 });
  s += k.path("M162 190H218", { end: "ak", sw: 1.6 }) + k.t(190, 178, L("scope", "范围"), { size: 12.5, a: "middle", fill: P.mute });
  s += k.rect(222, 60, 400, 320, { stroke: P.line, dash: "3 4" }) + k.t(236, 84, L("May become better at what it is allowed to do", "可以把获准做的事做得更好"), { size: 13, w: 600, fill: P.mute });
  s += box(k, 240, 104, 170, 78, L("Intelligent system", "智能系统"), L("plans, proposes, learns", "规划、提议、学习"), { nameSize: 15.5 });
  s += k.path("M412 143H446", { end: "ak" }) + box(k, 450, 104, 154, 78, L("Authority gate", "权限门禁"), L("budget, scope, expiry", "预算、范围、期限"), { dark: 1, nameSize: 15.5 });
  s += k.path("M527 184V224", { end: "ak" }) + box(k, 450, 228, 154, 64, L("Execution", "执行"), L("bounded commands", "有界指令"), { nameSize: 15 });
  s += k.path("M448 260H414", { end: "ak" }) + box(k, 240, 228, 170, 64, L("Evidence", "证据"), L("the system cannot edit it", "系统无法修改"), { nameSize: 15, fill: P.panel });
  s += k.path("M325 226V186", { stroke: P.mute, dash: "6 4", end: "am" }) + k.t(336, 210, L("verified lessons", "经验证的经验"), { size: 12.3, fill: P.mute });
  s += k.path("M606 260H672", { end: "ak", sw: 1.6 }) + box(k, 676, 214, 200, 92, L("World", "世界"), L("data, money, machines, people nearby", "数据、资金、机器、附近的人"), { nameSize: 16, subSize: 12.8, fill: P.panel });
  // verifier
  s += k.rect(676, 60, 200, 84, { stroke: P.blue, sw: 2 }) + k.c(776, 88, L("Independent verifier", "独立验证者"), 190, { size: 15.5, w: 650, fill: P.blue }) + k.c(776, 120, L("own keys, own access", "独立的密钥与取证途径"), 184, { size: 12.8, fill: P.mute }) + k.path("M776 212V148", { stroke: P.blue, sw: 1.6, end: "ab" }) + k.path("M674 80H640V36H90V146", { stroke: P.blue, sw: 1.6, end: "ab" }) + k.t(365, 28, L("verdict goes to the person, not to the system", "判定交给人，而不是交给系统"), { size: 13, w: 600, fill: P.blue, a: "middle" });
  // protection
  s += k.rect(222, 404, 654, 56, { fill: P.ink, stroke: P.ink }) + k.t(240, 428, L("Protective system", "保护系统"), { size: 15.5, w: 650, fill: P.white }) + k.t(240, 448, L("separate power and sensors; nothing above can disable it", "独立的供电与传感器；上层无法禁用"), { size: 12.8, fill: "#c3cee2" });
  s += k.path("M776 402V310", { stroke: P.blue, sw: 2.2, end: "ab" }) + k.t(788, 362, L("stop", "停止"), { size: 14, w: 650, fill: P.blue }) + k.path("M90 284V432H218", { stroke: P.blue, sw: 2.2, end: "ab" }) + k.t(102, 422, L("emergency stop", "紧急停止"), { size: 13, w: 650, fill: P.blue });
  s += k.path("M20 486H880", { stroke: P.line }) + k.t(20, 512, L("Never open to evolution: permissions, budgets, the verifier, the keys and the protective system.", "绝不向进化开放：许可、预算、验证者、密钥与保护系统。"), { size: 13.8, w: 600 }) + k.t(20, 536, L("The design for every acting system. The protective system applies to physical machines and has no OneAI Labs implementation.", "这是面向一切会行动的系统的设计。保护系统用于物理机器，OneAI Labs 尚无实现。"), { size: 12.6, fill: P.mute });
  return s;
} };

// 31 — eight stages as dependencies
export const f31 = { h: 566, draw(k, L) {
  const P = k.P; let s = "";
  const N = { I: [130, 270, L("Digital Intelligence", "数字智能")], II: [350, 150, L("Autonomous Intelligence Manufacturing", "自主智能制造")], III: [350, 350, L("Autonomous Computing Intelligence", "自主计算智能")], IV: [570, 250, L("AI-Native Computing Machines", "AI 原生计算机器")], V: [570, 432, L("Embodied and Physical Intelligence", "具身与物理智能")], VI: [780, 350, L("Autonomous Physical Manufacturing", "自主物理制造")], VII: [780, 130, L("Open Intelligence and Industrial Ecosystems", "开放智能与产业生态")] };
  const ed = (d, o) => k.path(d, { end: "ak", sw: 1.3, ...o });
  s += `<path d="M30 492C200 534 700 534 870 492" fill="none" stroke="${P.blue}" stroke-width="1.6" stroke-dasharray="2 5" stroke-linecap="round"/>`;
  s += ed("M170 228L266 176") + ed("M180 312L266 342") + ed("M214 264C330 226 400 230 484 246") + ed("M434 332L484 290") + ed("M150 312C190 440 380 446 484 438") + ed("M654 418L694 386") + ed("M434 352H694") + ed("M120 228C120 40 420 20 694 106") + ed("M434 144H694", { dash: "6 4", stroke: P.mute, end: "am" }) + ed("M350 308V194", { dash: "6 4", stroke: P.mute, end: "am" });
  for (const [n, [x, y, a]] of Object.entries(N)) { const on = n === "I"; s += k.rect(x - 82, y - 40, 164, 80, { fill: on ? P.ink : P.white, stroke: P.ink, sw: 1.2 }) + k.t(x - 72, y - 20, n, { size: 14, w: 650, fill: on ? "#8fb1ff" : P.blue }) + k.p(x - 72, y - 1, a, 148, { size: 12.8, w: 600, fill: on ? P.white : P.ink, lh: 15.5 }); }
  s += k.circ(450, 520, 20, { fill: P.white, stroke: "none" }) + k.t(450, 531, "Ω", { size: 32, w: 500, fill: P.blue, a: "middle" }) + k.t(450, 558, L("Connected Civilization: a direction, practised now, never complete", "连接的文明：是方向，现在就可以实践，没有完成之日"), { size: 13, fill: P.blue, a: "middle" });
  s += k.t(30, 24, L("Arrows show dependency, not time", "箭头表示依赖，不表示时间"), { size: 14, w: 650 }) + k.p(600, 24, L("Solid: required. Dashed: partial or informing. Filled: entered.", "实线：必需。虚线：部分依赖或提供支持。实心：已进入。"), 280, { size: 12.4, fill: P.mute });
  return s;
} };
