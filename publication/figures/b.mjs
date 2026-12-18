// Figures 14–25.
import { rng, pol, arc, r1 } from "./kit.mjs";
import { box, omegaStrands } from "./a.mjs";
export const f14 = { h: 640, legend: "P", draw(k, L) {
  const P = k.P, cx = 450, cy = 315, R = 205; let s = "";
  const n = [[L("Find a real gap", "发现真实缺口"), "OneField"], [L("State a hypothesis", "写明假设"), "OneMind"], [L("Decompose", "分解"), "OneMind"], [L("Search what exists", "搜索已有之物"), "OneField · AI Recycle"], [L("Manufacture candidates", "制造候选"), "OneForge · AI Recycle"], [L("Design the experiment", "设计实验"), L("frozen before results", "见到结果前冻结")], [L("Allocate compute", "分配算力"), "OneGPU · OneYi"], [L("Verify", "验证"), L("Independent Verifier", "独立验证器")], [L("Decide", "决定"), L("people", "人")], [L("Record", "记录"), L("whatever the sign", "无论正负")]];
  n.forEach(([a, b], i) => { const ang = -90 + i * 36, [x, y] = pol(cx, cy, R, ang); s += k.path(arc(cx, cy, R, ang + 8.5, ang + 28), { dash: "6 4", stroke: P.mute, end: "am", sw: 1.5 });
    const v = i === 7, h = i === 8; s += k.circ(x, y, 22, { fill: h ? P.ink : P.white, stroke: v ? P.blue : P.ink, sw: v ? 2.4 : 1.3 }) + k.t(x, y + 5, i + 1, { size: 15, w: 650, a: "middle", fill: h ? P.white : v ? P.blue : P.ink });
    const c = Math.cos((ang * Math.PI) / 180), an = Math.abs(c) < 0.2 ? "middle" : c > 0 ? "start" : "end"; const lx = an === "middle" ? x : x + Math.sign(c) * 33, ly = an === "middle" ? (i === 0 ? y - 46 : y + 42) : y - 3; s += k.t(lx, ly, a, { size: 15, w: 600, a: an, fill: v ? P.blue : P.ink }) + k.t(lx, ly + 18, b, { size: 12.5, a: an, fill: P.mute }); });
  s += k.circ(cx, cy, 92, { fill: P.panel, stroke: "none" }) + k.c(cx, cy - 22, "OneField", 150, { size: 18, w: 650 }) + k.c(cx, cy + 12, L("positive and negative results have equal standing", "正面与否定结果地位相同"), L(142, 112), { size: 12.8, fill: P.mute });
  const [ax, ay] = pol(cx, cy, R, -126); s += k.path(`M${r1(ax + 15)} ${r1(ay + 20)}L${cx - 56} ${cy - 76}`, { stroke: P.mute, end: "am", dash: "6 4" }); const [bx, by] = pol(cx, cy, R, 18); s += k.path(`M${cx + 90} ${cy + 26}L${r1(bx - 24)} ${r1(by - 4)}`, { stroke: P.mute, end: "am", dash: "6 4" });
  s += k.t(cx, 622, L("Separate parts exist. The complete cycle is planned and has not been demonstrated.", "各部分已分别存在。完整周期仍属计划，尚未演示。"), { size: 12.8, fill: P.mute, a: "middle" });
  return s;
} };
export const f15 = { h: 600, draw(k, L) {
  const P = k.P; let s = ""; const cx = 225, cy = 245, R = 148;
  const n = [L("Experience", "经验"), L("Proposal", "提议"), L("Construction", "构建"), L("Independent verification", "独立验证"), L("Human decision", "人的决定"), L("Controlled release", "受控发布"), L("Observation", "观察")];
  s += k.t(20, 26, L("The governed loop", "受治理的闭环"), { size: 15, w: 650 });
  s += `<path d="${arc(cx, cy, 190, 47, 157)}" fill="none" stroke="${P.blue}" stroke-opacity=".13" stroke-width="46"/>`;
  n.forEach((a, i) => { const st = 360 / 7, ang = -90 + i * st, [x, y] = pol(cx, cy, R, ang), v = i === 3, h = i === 4; s += k.path(arc(cx, cy, R, ang + 10, ang + st - 11), { sw: 1.5, end: "ak" }) + k.circ(x, y, 18, { fill: h ? P.ink : P.white, stroke: v ? P.blue : P.ink, sw: v ? 2.4 : 1.3 }) + k.t(x, y + 5, i + 1, { size: 14, w: 650, a: "middle", fill: h ? P.white : v ? P.blue : P.ink });
    const inn = pol(cx, cy, Math.abs(Math.cos((ang * Math.PI) / 180)) > 0.9 ? R - 70 : R - 52, ang); s += k.c(inn[0], inn[1], a, 92, { size: 12.8, w: 600, fill: v ? P.blue : P.ink }); });
  s += k.c(cx, cy, L("frozen baseline", "冻结的基线"), 80, { size: 12, fill: P.mute });
  s += k.t(cx, 478, L("the filter is held by someone other than the maker", "筛子由制作者以外的人掌握"), { size: 13, fill: P.blue, w: 600, a: "middle" });
  s += k.path(`M20 ${510}H430`, { stroke: P.line }) + k.p(20, 532, L("No release without a tested way back. Permission never grows by itself.", "没有经过测试的退路就不发布。许可绝不自行增长。"), 410, { size: 13 });
  // conjecture chart
  const x0 = 520, y0 = 440, w = 340, h = 330; s += k.t(490, 26, L("Conjecture 1, as a picture", "猜想 1 的图示"), { size: 15, w: 650 });
  s += `<path d="M${x0 + 140} ${y0 - 170}L${x0 + 320} ${y0 - 320}V${y0 - 170}Z" fill="${P.warn}" fill-opacity=".1"/>`;
  s += k.path(`M${x0} ${y0 - h}V${y0}H${x0 + w}`, { sw: 1.3 }) + k.path(`M${x0} ${y0}L${x0 + 140} ${y0 - 170}H${x0 + 330}`, { stroke: P.blue, sw: 2.6 }) + k.path(`M${x0 + 140} ${y0 - 170}L${x0 + 320} ${y0 - 320}`, { stroke: P.warn, sw: 1.8, dash: "6 4" }) + k.path(`M${x0 + 140} ${y0}V${y0 - 166}`, { stroke: P.faint, dash: "2 3" });
  s += k.t(x0 + 140, y0 + 20, "λ = μ", { size: 13, a: "middle", mono: true }) + k.t(x0 + w, y0 + 42, L("rate of generation λ →", "生成速率 λ →"), { size: 13, a: "end", fill: P.mute }) + k.t(x0 - 14, y0 - h / 2, L("improvements claimed or kept", "被宣称的或得以保持的改进"), { size: 13, a: "middle", rot: -90, fill: P.mute });
  s += k.t(x0 + 328, y0 - 148, L("durable improvement", "持久改进"), { size: 13.5, w: 600, fill: P.blue, a: "end" }) + k.t(x0 + 172, y0 - 290, L("claimed improvement", "宣称的改进"), { size: 13.5, w: 600, fill: P.warn, a: "middle" }) + k.t(x0 + 312, y0 - 194, L("verification debt", "验证债务"), { size: 13.5, w: 600, fill: P.warn, a: "end" });
  s += k.p(490, 520, L("Schematic, not data. μ is the rate at which an independent party can verify to a fixed standard.", "示意图，并非数据。μ 是独立一方按固定标准进行验证的速率。"), 380, { size: 12.5, fill: P.mute });
  return s;
} };
export const f16 = { h: 480, legend: "ILU", draw(k, L) {
  const P = k.P; let s = "";
  const st = [["A", L("Digital intelligence", "数字智能"), L("wrong answers, unauthorised actions", "错误答案，越权行动"), "I"], ["B", L("Virtual embodiment", "虚拟具身"), L("misplaced trust", "错误的信任"), "I"], ["C", L("Simulated embodiment", "仿真具身"), L("errors of the simulator", "模拟器的误差"), "L"], ["D", L("Physical embodiment", "物理具身"), L("physical harm", "人身与物理伤害"), "L"], ["E", L("Physical manufacturing", "物理制造"), L("harm repeated at scale", "规模化重复的伤害"), "L"], ["F", L("Connected physical intelligence", "连接的物理智能"), L("failures that spread", "蔓延的故障"), "U"]];
  const w = 138; s += k.path("M20 372L880 372", { stroke: P.line });
  st.forEach(([a, b, c, t], i) => { const x = 20 + i * 145, y = 300 - i * 44; const on = t === "I"; s += k.rect(x, y, w, 372 - y, { fill: on ? P.ink : P.white, stroke: on ? P.ink : t === "U" ? P.blue : P.faint, dash: on ? undefined : t === "U" ? undefined : "2 3", r: 0 }) + k.t(x + 12, y + 24, a, { size: 17, w: 650, fill: on ? P.white : t === "U" ? P.blue : P.mute }) + k.tag(x + w - 12, y - 10, t);
    const ty = y + (i === 0 ? 43 : 48); s += k.p(x + 12, ty, b, w - 18, { size: 13, w: 600, fill: on ? P.white : P.ink, lh: 16 }); s += k.p(x + 2, 394, c, w - 8, { size: 12.3, fill: P.mute }); });
  s += k.path("M150 190L700 26", { stroke: P.blue, sw: 1.4, end: "ab" }) + k.t(120, 118, L("consequence of error, rising", "错误的后果逐级加重"), { size: 13.5, w: 600, fill: P.blue }) + k.t(120, 138, L("reversibility, falling", "可撤回程度逐级下降"), { size: 13, fill: P.mute });
  s += k.t(20, 440, L("Below each stage: the new kind of error it makes possible.", "各阶段下方：它带来的新一类错误。"), { size: 12.8, fill: P.mute });
  return s;
} };
export const f17 = { h: 560, concept: true, draw(k, L) {
  const P = k.P; let s = "";
  const lane = (y, h, a, b, c, o = {}) => k.rect(230, y, 450, h, { stroke: o.col || P.ink, sw: o.sw || 1.2, fill: o.fill || P.white }) + k.t(250, y + 30, a, { size: 16, w: 650, fill: o.ink || P.ink }) + k.p(250, y + 53, b, 410, { size: 13, fill: o.mu || P.mute }) + k.t(664, y + 28, c, { size: 12.5, a: "end", fill: o.mu || P.mute, mono: true });
  s += lane(40, 96, L("Cognitive system", "认知系统"), L("proposes goals and constraints: place this part there, at no more than this force", "提出目标与约束：把这个零件放到那里，力不超过这个值"), L("slow, general", "慢，通用"));
  s += lane(212, 96, L("Control system", "控制系统"), L("accepts only commands inside a certified envelope, at a fixed rate", "只接受认证包络之内的指令，以固定速率运行"), L("fast, bounded", "快，有界"), { fill: P.panel });
  s += lane(384, 96, L("Protective system", "保护系统"), L("own sensors, own power path; can stop the machine; cannot be disabled from above", "独立的传感器与供电；能够停下机器；上层无法禁用"), L("always on", "始终在线"), { fill: P.ink, ink: P.white, mu: "#c3cee2" });
  s += k.path("M455 138V208", { end: "ak", sw: 1.6 }) + k.t(468, 168, L("narrow, typed interface", "狭窄而有类型的接口"), { size: 13, w: 600 }) + k.t(468, 187, L("no free text passes", "不允许自由文本通过"), { size: 12.5, fill: P.mute });
  s += k.path("M400 382V312", { stroke: P.blue, sw: 2, end: "ab" }) + k.t(412, 350, L("stop", "停止"), { size: 13.5, w: 650, fill: P.blue });
  // left: simulation
  s += box(k, 20, 40, 160, 96, L("Simulation", "仿真"), L("randomised, cheap, always wrong", "随机化、便宜、总是错的"), { fill: P.panel, stroke: P.line, subSize: 12.3 }) + box(k, 20, 212, 160, 96, L("Transfer study", "迁移研究"), L("predicted against observed", "预测与观测对照"), { stroke: P.blue, sw: 1.6, subSize: 12.3 });
  s += k.path("M100 138V208", { end: "ak" }) + k.path("M182 260H226", { end: "ak" }) + k.t(108, 178, L("policy + validity range", "策略 + 有效范围"), { size: 12, fill: P.mute });
  // right: machine and person
  s += k.path("M682 260H738", { end: "ak" }) + box(k, 742, 212, 138, 96, L("Motors, sensors", "电机与传感器"), L("the physical world", "物理世界"), { subSize: 12.5 }) + k.path("M682 432H811V312", { stroke: P.blue, sw: 2, end: "ab" }) + k.path("M780 210V88H684", { end: "ak", dash: "6 4", stroke: P.mute }) + k.t(788, 150, L("observation", "观测"), { size: 12.5, fill: P.mute });
  s += box(k, 20, 384, 160, 96, L("Person", "人"), L("physical emergency stop", "物理急停"), { fill: P.panel, subSize: 12.5 }) + k.path("M182 432H226", { stroke: P.blue, sw: 2, end: "ab" });
  s += k.t(20, 524, L("No language-model output reaches a motor without passing through a layer that does not understand language.", "任何语言模型的输出，都必须先经过一个不懂语言的层，才可能到达电机。"), { size: 13.2, w: 600 });
  return s;
} };
export const f18 = { h: 470, concept: true, draw(k, L) {
  const P = k.P; let s = "";
  const st = [[L("Need", "需要"), L("what was asked", "要求了什么")], [L("Design", "设计"), L("what was intended", "打算怎样")], [L("Process plan", "工艺规划"), L("how, within budget", "在预算内如何做")], [L("Robotic execution", "机器人执行"), L("what was done", "实际做了什么")], [L("Quality control", "质量控制"), L("what was measured", "测得了什么")], [L("Product record", "产品记录"), L("who accepted it", "由谁接受")]];
  st.forEach(([a, b], i) => { const x = 20 + i * 146, v = i === 4; s += k.rect(x, 60, 126, 92, { stroke: v ? P.blue : P.ink, sw: v ? 2 : 1.1, fill: i === 3 ? P.ink : P.white }) + k.c(x + 63, 92, a, 114, { size: 14.2, w: 600, fill: i === 3 ? P.white : v ? P.blue : P.ink }) + k.c(x + 63, 126, b, 114, { size: 12.2, fill: i === 3 ? "#c3cee2" : P.mute }); if (i < 5) s += k.path(`M${x + 128} 106H${x + 142}`, { end: "ak" }); s += k.path(`M${x + 63} 154V210`, { stroke: P.blue, sw: 1.4, end: "ab" }); });
  s += k.path("M594 44V176", { stroke: P.blue, sw: 1.6, dash: "7 4" }) + k.t(594, 34, L("separate organisation", "组织上分离"), { size: 12.5, a: "middle", fill: P.blue, w: 600 });
  s += k.rect(20, 214, 856, 92, { fill: P.panel, stroke: P.line }) + k.t(38, 242, L("Digital twin that carries evidence, not only state", "承载证据而不只是状态的数字孪生"), { size: 15, w: 650 });
  for (let i = 0; i < 6; i++) { const x = 27 + i * 146; s += k.rect(x, 262, 112, 26, { fill: P.white, stroke: P.blue, r: 2 }) + k.c(x + 56, 275, L(["request", "model", "plan", "trace", "measurement", "signature"][i], ["需求单", "模型", "计划", "轨迹", "测量", "签名"][i]), 104, { size: 12.2, fill: P.blue }); if (i < 5) s += k.path(`M${x + 113} 275h32`, { stroke: P.blue, sw: 1.1 }); }
  s += k.path("M520 308V346H230V310", { dash: "6 4", stroke: P.mute, end: "am" }) + k.t(375, 366, L("defects change the design, with approval", "缺陷经批准后改变设计"), { size: 12.8, fill: P.mute, a: "middle" });
  s += k.path("M813 308V346H700", { dash: "6 4", stroke: P.mute, end: "am" }) + k.p(690, 350, L("take apart, reuse", "拆解与再用"), 120, { size: 12.8, fill: P.mute, a: "end" });
  s += k.t(20, 420, L("Enforced outside the planner: material and energy budgets, traceability to the batch, a halt within a known time.", "在规划系统之外强制执行：材料与能源预算、批次追溯、在已知时间内停线。"), { size: 13 });
  s += k.t(20, 444, L("OneFactory has no implementation.", "OneFactory 没有任何实现。"), { size: 12.8, fill: P.mute });
  return s;
} };
export const f19 = { top: 90, h: 620, draw(k, L) {
  const P = k.P; let s = ""; const O = [300, 190];
  const V = [L("Application", "应用"), L("Cognitive architecture", "认知架构"), L("Capability manufacturing", "能力制造"), L("Algorithms", "算法"), L("Runtime and compiler", "运行时与编译器"), L("Instruction set", "指令集"), L("Co-design, hardware", "协同设计与硬件")];
  const H = [["OneVideo", 1], ["Construction", 1], ["Trading OS", 1], [L("Health, education, science…", "医疗、教育、科研……"), 0], [L("not yet named", "尚未命名"), 0]];
  const Z = [[L("Digital agents", "数字智能体"), "I"], [L("Virtual embodiment", "虚拟具身"), "I"], [L("AI-native computer", "AI 原生计算机"), "L"], [L("Robots", "机器人"), "L"], [L("Manufacturing", "制造"), "L"]];
  // faces
  const zx = -36, zy = 31; s += `<path d="M${O[0]} ${O[1]}h560v372h-560z" fill="${P.panel}"/>`;
  for (let i = 0; i < 7; i++) { const y = O[1] + 26 + i * 52; s += k.path(`M${O[0] + 166} ${y}H${O[0] + 560}`, { stroke: P.line, sw: 0.8 }); }
  for (let j = 0; j < 5; j++) { const x = O[0] + 196 + j * 84; s += k.path(`M${x} ${O[1]}V${O[1] + 372}`, { stroke: H[j][1] ? P.faint : P.line, sw: 0.8, dash: H[j][1] ? undefined : "3 4" }); for (let i = 0; i < 7; i++) { const y = O[1] + 26 + i * 52, on = H[j][1] && i < 1, part = H[j][1] && i < 5; s += k.circ(x, y, on ? 6 : 4.2, { fill: on ? P.blue : part ? P.white : P.panel, stroke: part ? P.blue : P.faint, sw: 1.4, dash: part ? undefined : "1.6 2" }); } }
  s += k.path(`M${O[0]} ${O[1]}V${O[1] + 396}`, { sw: 2.2, end: "ak" }) + k.path(`M${O[0]} ${O[1]}H${O[0] + 572}`, { sw: 2.2, end: "ak" }) + k.path(`M${O[0]} ${O[1]}L${O[0] + zx * 6} ${O[1] + zy * 6}`, { sw: 2.2, end: "ak", stroke: P.blue });
  V.forEach((a, i) => { s += k.t(O[0] + 14, O[1] + 30.5 + i * 52, a, { size: 12.6, w: 600 }); });
  H.forEach(([a, on], j) => { s += k.c(O[0] + 196 + j * 84, O[1] - 30, a, 82, { size: 12.5, w: 600, fill: on ? P.ink : P.mute }); });
  Z.forEach(([a, t], i) => { const x = O[0] + zx * (i + 1), y = O[1] + zy * (i + 1); s += k.tag(x, y, t).replace(/4\.3/g, "5") + k.t(x - 12, y - 4, a, { size: 13, w: 600, a: "end", fill: t === "I" ? P.ink : P.mute }); });
  s += k.t(O[0] + 572, O[1] - 66, L("HORIZONTAL EXPANSION", "横向扩展"), { size: 12.5, w: 650, fill: P.blue, a: "end", ls: L(1, 2) }) + k.t(O[0] + 8, 604, L("VERTICAL DEPTH", "纵向深化"), { size: 12.5, w: 650, fill: P.blue, ls: L(1, 2) }) + k.t(20, 412, L("PHYSICAL EVOLUTION", "物理演进"), { size: 12.5, w: 650, fill: P.blue, ls: L(1, 2) });
  s += k.p(20, 470, L("Filled: in use or at pilot stage. Open: shared capability under research. Dotted: no OneAI Labs implementation.", "实心：已使用或处于试点。空心：研究中的共享能力。点线：OneAI Labs 尚无实现。"), 220, { size: 12.5, fill: P.mute });
  return s;
} };
export const f20 = { h: 560, draw(k, L) {
  const P = k.P; let s = "";
  s += box(k, 20, 90, 138, 96, L("Person", "人"), L("grants scope, budget, time", "授予范围、预算、期限"), { fill: P.panel, subSize: 12.3 }) + k.path("M160 138H216", { end: "ak" }) + k.t(188, 126, L("authority", "权限"), { size: 12, fill: P.mute, a: "middle" });
  s += k.rect(200, 34, 0, 0, {}) + k.rect(220, 54, 170, 168, { stroke: P.line, dash: "2 3" }) + k.t(305, 46, L("executor's domain", "执行者的领域"), { size: 12.5, a: "middle", fill: P.mute }) + box(k, 235, 90, 140, 96, L("Executor", "执行者"), L("does the work", "完成工作"), { nameSize: 16 });
  s += k.path("M377 138H450", { end: "ak" }) + k.t(414, 126, L("artefacts", "制品"), { size: 12, a: "middle", fill: P.mute }) + k.t(414, 156, L("+ digest", "+ 摘要"), { size: 12, a: "middle", fill: P.mute });
  s += k.rect(454, 78, 130, 120, { fill: P.panel, stroke: P.ink }) + k.c(519, 116, L("Evidence store", "证据存储"), 118, { size: 14.5, w: 600 }) + k.c(519, 158, L("append-only to the executor", "执行者只能追加"), 116, { size: 12.2, fill: P.mute });
  s += k.path("M660 138H588", { stroke: P.blue, sw: 1.6, end: "ab", dash: "6 4" }) + k.t(624, 126, L("fetch", "取证"), { size: 12, a: "middle", fill: P.blue }) + k.t(624, 158, L("by digest", "按摘要"), { size: 12, a: "middle", fill: P.blue });
  s += k.rect(664, 54, 216, 168, { stroke: P.blue, sw: 1.8 }) + k.t(772, 46, L("separate administration", "独立的管理方"), { size: 12.5, a: "middle", fill: P.blue }) + k.c(772, 106, L("Independent Verifier", "独立验证器"), 206, { size: 17, w: 650, fill: P.blue }) + k.c(772, 154, L("applies checks it controls and signs with a key the executor has never held", "施加由自己掌握的检查，并用执行者从未持有过的密钥签署"), 196, { size: 12.5, fill: P.mute });
  s += k.path("M760 224V276H95V190", { stroke: P.blue, sw: 1.8, end: "ab" }) + k.t(430, 268, L("receipt: bound to one revision, expires", "收据：绑定到一个版本，会过期"), { size: 13, w: 600, a: "middle", fill: P.blue });
  s += k.t(20, 312, L("The dashed step is planned: today the service checks evidence submitted to it.", "虚线步骤仍属计划：该服务目前检查的是提交给它的证据。"), { size: 12.5, fill: P.mute });
  s += k.t(20, 360, L("Degrees of independence", "独立性的等级"), { size: 14.5, w: 650 });
  const la = [[L("Self-report", "自我报告"), L("exploration", "探索")], [L("Separate process and keys", "独立的进程与密钥"), L("routine digital work", "日常数字工作")], [L("Separate administration", "独立的管理方"), L("release decisions", "发布决定")], [L("Separate institution", "独立的机构"), L("public capability claims", "公开的能力主张")], [L("Several, adversarial", "多家机构，对抗式"), L("safety-critical, physical", "安全攸关与物理系统")]];
  la.forEach(([a, b], i) => { const x = 20 + i * 173, y = 462 - i * 18, on = i <= 2; s += k.rect(x, y, 167, 534 - y, { fill: i === 0 ? P.soft : on ? P.ink : P.white, stroke: on ? "none" : P.faint, dash: on ? undefined : "2 3", r: 0 }) + k.p(x + 12, y + 22, `${i}\u2002${a}`, 148, { size: 12.8, w: 600, fill: i > 0 && on ? P.white : P.ink, lh: 16 }) + k.t(x + 12, 524, b, { size: 12, fill: i > 0 && on ? "#c3cee2" : P.mute }); });
  s += k.t(538, 380, L("needs partners", "需要合作伙伴"), { size: 12.8, fill: P.blue, w: 600 }) + k.path("M538 388H706", { stroke: P.blue, sw: 1.2, end: "ab" });
  return s;
} };
export const f21 = { top: 34, h: 530, draw(k, L) {
  const P = k.P; let s = ""; const x0 = 110, y0 = 470, S = 400; const X = (v) => x0 + v * S, Y = (v) => y0 - v * S;
  const lev = [[1, "#eef3ff"], [0.75, "#d6e2ff"], [0.5, "#aec6ff"], [0.25, "#7fa4ff"]];
  // contours of min(x, y): region min>=c is the square [c,1]^2
  s += `<rect x="${x0}" y="${y0 - S}" width="${S}" height="${S}" fill="${P.panel}"/>`;
  [0.2, 0.4, 0.6, 0.8].forEach((c, i) => { s += `<rect x="${r1(X(c))}" y="${r1(Y(1))}" width="${r1(S * (1 - c))}" height="${r1(S * (1 - c))}" fill="${P.blue}" fill-opacity="${[0.07, 0.1, 0.14, 0.2][i]}"/>` + k.path(`M${r1(X(c))} ${r1(Y(1))}V${r1(Y(c))}H${r1(X(1))}`, { stroke: P.blue, sw: 0.9, op: 0.6 }); });
  s += k.path(`M${x0} ${y0 - S - 12}V${y0}H${x0 + S + 12}`, { sw: 1.5 }) + k.path(`M${x0} ${y0}L${x0 + S} ${y0 - S}`, { stroke: P.blue, sw: 1, dash: "3 4" });
  s += k.t(x0 + S / 2, y0 + 34, L("how completely the action can be reversed →", "行动可以被撤回的完整程度 →"), { size: 13.5, a: "middle" }) + k.t(x0 - 26, y0 - S / 2, L("how reliably the result can be verified before harm →", "伤害发生前结果可被验证的可靠程度 →"), { size: 13.5, a: "middle", rot: -90 });
  const pt = [[0.9, 0.87, "1"], [0.24, 0.86, "2"], [0.72, 0.28, "3"], [0.12, 0.16, "4"]]; pt.forEach(([a, b, n]) => { s += k.circ(X(a), Y(b), 13, { fill: P.ink, stroke: P.white, sw: 2 }) + k.t(X(a), Y(b) + 5, n, { size: 13, w: 650, fill: P.white, a: "middle" }); });
  const li = [[L("Draft in a private workspace", "在私有工作区起草"), L("delegate fully", "完全委托")], [L("Send a payment", "付款"), L("prepare automatically, approve by hand", "自动准备，人工批准")], [L("Give strategic advice", "提供战略建议"), L("show the evidence and the dissent", "出示证据与异议")], [L("Administer a treatment", "实施治疗"), L("inform; a qualified person decides", "提供信息，由有资质的人决定")]];
  li.forEach(([a, b], i) => { const y = 106 + i * 62; s += k.circ(566, y, 12, { fill: P.ink, stroke: "none" }) + k.t(566, y + 5, i + 1, { size: 13, w: 650, fill: P.white, a: "middle" }) + k.t(590, y, a, { size: 14.5, w: 600 }) + k.t(590, y + 19, b, { size: 12.8, fill: P.mute }); });
  s += k.t(552, 66, L("Darker means a higher ceiling", "颜色越深，上限越高"), { size: 12.8, fill: P.blue, w: 600 });
  s += k.path("M552 344H880", { stroke: P.line }) + k.p(552, 370, L("autonomy ≤ min(reversibility, verifiability)", "自主权 ≤ min(可撤回程度, 可验证程度)"), 330, { size: 14, w: 650 }) + k.p(552, 402, L("A more capable system does not move the ceiling. Undo, simulation, staged execution and better checks do. Positions are illustrative.", "系统能力更强，不会抬高上限；撤销、仿真、分阶段执行和更好的检查才会。图中位置为示意。"), 322, { size: 12.8, fill: P.mute });
  return s;
} };
export const f22 = { h: 540, draw(k, L) {
  const P = k.P; let s = ""; const cx = 270, cy = 262;
  s += k.circ(cx, cy, 230, { stroke: P.mute, dash: "6 5", sw: 1.3 }) + k.circ(cx, cy, 158, { fill: P.panel, stroke: P.ink, sw: 1.2 }) + k.circ(cx, cy, 84, { fill: P.ink, stroke: P.ink });
  s += k.c(cx, cy - 12, L("Core infrastructure", "核心技术基础设施"), 130, { size: 15, w: 650, fill: P.white }) + k.c(cx, cy + 28, L("shared by every tier", "由各层共享"), 120, { size: 12.2, fill: "#c3cee2" });
  [["OneVideo", -90], ["Construction", 41], ["Trading OS", 139]].forEach(([a, g]) => { const [x, y] = pol(cx, cy, 121, g); s += k.c(x, y, a, 96, { size: 13.2, w: 600 }); });
  [[L("Developers", "开发者"), -135], [L("Institutions", "专业机构"), -45], [L("Researchers", "研究者"), 45], [L("Enterprises", "企业"), 135]].forEach(([a, g]) => { const [x, y] = pol(cx, cy, 196, g); s += k.rect(x - 50, y - 15, 100, 30, { fill: P.white, stroke: P.mute }) + k.c(x, y, a, 92, { size: 13, w: 550 }); });
  const nt = [[L("Open partner ecosystem", "开放伙伴生态"), L("shared contracts; early stage", "共享契约；尚处早期"), "P"], [L("First-party industry intelligence", "自营行业智能"), L("exposes the core to demanding use", "使核心经受苛刻使用的考验"), "I"], [L("Core technology infrastructure", "核心技术基础设施"), L("models, compute, licensing, tools", "模型、计算、授权、工具"), "I"]];
  nt.forEach(([a, b, t], i) => { const y = 62 + i * 58; s += k.tag(558, y - 5, t) + k.t(574, y, a, { size: 15, w: 650 }) + k.t(574, y + 19, b, { size: 12.8, fill: P.mute }); });
  const cy2 = [[L("Products and services", "产品与服务"), 560, 270], [L("Revenue and consented evidence", "收入与经同意的证据"), 730, 270], [L("Research", "研究"), 730, 382], [L("A better core", "更好的核心"), 560, 382]]; cy2.forEach(([a, x, y], i) => { s += k.rect(x, y, 150, 62, { stroke: i === 2 ? P.blue : P.ink, sw: i === 2 ? 1.8 : 1.1, fill: P.white }) + k.c(x + 75, y + 31, a, 138, { size: 13.5, w: 600, fill: i === 2 ? P.blue : P.ink }); });
  s += k.path("M712 301H727", { end: "ak" }) + k.path("M805 334V379", { end: "ak" }) + k.path("M728 413H713", { end: "ak" }) + k.path("M635 380V335", { end: "ak" }) + k.t(560, 250, L("How value returns to research", "价值如何回到研究"), { size: 14, w: 650 }) + k.p(560, 474, L("The design of an incentive, not a forecast.", "这是对激励的设计，不是预测。"), 320, { size: 12.8, fill: P.mute });
  return s;
} };
export const f23 = { h: 566, draw(k, L) {
  const P = k.P; let s = "";
  const N = { I: [130, 270, L("Digital intelligence infrastructure", "数字智能基础设施")], II: [350, 150, L("Autonomous intelligence manufacturing", "自主智能制造")], III: [350, 350, L("Autonomous computing infrastructure", "自主计算基础设施")], IV: [570, 250, L("AI-native computing", "AI 原生计算")], V: [570, 400, L("Virtual and physical embodiment", "虚拟与物理具身")], VI: [780, 400, L("Hardware and physical manufacturing", "硬件与物理制造")], VII: [780, 150, L("Open global industry intelligence", "开放的全球产业智能")] };
  const ed = (d, o) => k.path(d, { end: "ak", sw: 1.3, ...o });
  s += `<path d="M30 478C200 520 700 520 870 478" fill="none" stroke="${P.blue}" stroke-width="1.6" stroke-dasharray="2 5" stroke-linecap="round"/>`;
  s += ed("M170 232L266 176") + ed("M180 308L266 342") + ed("M212 264C330 226 400 230 486 246") + ed("M432 332L486 290") + ed("M432 366L486 386") + ed("M190 310C280 450 400 430 486 412") + ed("M652 400H696") + ed("M384 390C480 474 640 474 740 441") + ed("M120 230C120 40 420 20 694 128") + ed("M432 150H696", { dash: "6 4", stroke: P.mute, end: "am" }) + ed("M350 310V193", { dash: "6 4", stroke: P.mute, end: "am" });
  for (const [n, [x, y, a]] of Object.entries(N)) { const on = n === "I"; s += k.rect(x - 82, y - 40, 164, 80, { fill: on ? P.ink : P.white, stroke: P.ink, sw: 1.2 }) + k.t(x - 72, y - 22, n, { size: 14, w: 650, fill: on ? "#8fb1ff" : P.blue }) + k.p(x - 72, y - 3, a, 146, { size: 13, w: 600, fill: on ? P.white : P.ink, lh: 16 }); }
  s += k.circ(450, 508, 22, { fill: P.white, stroke: "none" }) + k.t(450, 519, "Ω", { size: 32, w: 500, fill: P.blue, a: "middle" }) + k.t(450, 549, L("Connected civilization: a direction, practised now, never complete", "连接的文明：是方向，现在就可以实践，没有完成之日"), { size: 13, fill: P.blue, a: "middle" });
  s += k.t(30, 24, L("Arrows show dependency, not time", "箭头表示依赖，不表示时间"), { size: 14, w: 650 }) + k.p(30, 46, L("Solid: required. Dashed: partial or informing. Filled: entered.", "实线：必需。虚线：部分依赖或提供支持。实心：已进入。"), 190, { size: 12.4, fill: P.mute });
  return s;
} };
export const f24 = { theme: "dark", top: 44, h: 560, draw(k, L) {
  const P = k.P; let s = ""; const rand = rng(5);
  const A = [246, 250], B = [654, 250], R = 172;
  // left: ordered lattice (creation). right: relations (connection)
  for (let i = -5; i <= 5; i++) { const x = A[0] + i * 28, h = Math.sqrt(Math.max(0, R * R - (i * 28) ** 2)); s += k.path(`M${x} ${r1(A[1] - h)}V${r1(A[1] + h)}`, { stroke: "#4c6090", sw: 0.8 }) + k.path(`M${r1(A[0] - h)} ${A[1] + i * 28}H${r1(A[0] + h)}`, { stroke: "#4c6090", sw: 0.8 }); }
  const pts = []; while (pts.length < 74) { const a = rand() * 360, r = Math.sqrt(rand()) * (R - 12); pts.push(pol(B[0], B[1], r, a)); }
  pts.forEach((p, i) => { pts.map((q, j) => [Math.hypot(p[0] - q[0], p[1] - q[1]), j]).sort((a, b) => a[0] - b[0]).slice(1, 4).forEach(([, j]) => { if (j > i) s += k.path(`M${r1(p[0])} ${r1(p[1])}L${r1(pts[j][0])} ${r1(pts[j][1])}`, { stroke: "#4c6090", sw: 0.8 }); }); }); pts.forEach((p) => (s += k.circ(p[0], p[1], 2.4, { fill: "#a9c3ff", stroke: "none" })));
  s += k.circ(...A, R, { stroke: P.blue, sw: 1.5 }) + k.circ(...B, R, { stroke: P.blue, sw: 1.5 });
  const pl = (cx, a, b) => `<rect x="${cx - 112}" y="198" width="224" height="106" rx="3" fill="#0b1224" fill-opacity=".93"/>` + k.c(cx, 222, a, 210, { size: 19, w: 650 }) + k.c(cx, 267, b, 206, { size: 13, fill: P.mute });
  s += pl(A[0], "OneAI Labs", L("How can intelligence be created, run, improved and governed?", "智能如何被创造、运行、改进和治理？")) + pl(B[0], "WAOC", L("How can people, intelligence, knowledge and the world be connected with trust?", "人、智能、知识与世界如何以值得信任的方式相连？"));
  s += k.path("M424 226C440 212 460 212 476 226", { stroke: P.sky, sw: 1.6, end: "ab" }) + k.path("M476 274C460 288 440 288 424 274", { stroke: P.sky, sw: 1.6, end: "ab" }) + k.c(450, 202, L("means", "手段"), 80, { size: 13, fill: P.sky }) + k.c(450, 300, L("purpose", "目的"), 80, { size: 13, fill: P.sky });
  s += k.t(450, 462, L("A legitimate connection", "正当的连接"), { size: 14.5, w: 650, a: "middle" });
  [L("entered knowingly", "在知情下进入"), L("what passes is visible", "看得见流经的内容"), L("can be ended", "可以结束"), L("each leaves with what is theirs", "各自带走属于自己的东西")].forEach((a, i) => { const x = 122 + i * 218; s += k.rect(x - 100, 480, 200, 34, { stroke: P.line, fill: P.panel }) + k.c(x, 497, a, 190, { size: 12.8 }); });
  s += k.t(450, 546, L("A shared vision. Not a statement of ownership or of technical integration.", "共同的愿景，不表示所有权关系，也不表示技术集成。"), { size: 12.5, fill: P.mute, a: "middle" });
  return s;
} };
export const f25 = { theme: "dark", h: 640, draw(k, L) {
  const P = k.P; let s = ""; const rand = rng(23), cx = 450, cy = 270, R = 190; const pts = [];
  // points along a smooth Omega centreline: left foot, ring, right foot
  const line = [], bz = (a, b, c, d, n) => { for (let i = 0; i < n; i++) { const t = i / n, m = 1 - t; line.push([0, 1].map((q) => m ** 3 * a[q] + 3 * m * m * t * b[q] + 3 * m * t * t * c[q] + t ** 3 * d[q])); } };
  const F = cy + R * 1.06, S0 = pol(cx, cy, R, 125), S1 = pol(cx, cy, R, 415);
  bz([cx - 380, F], [cx - R * 0.1, F], [S0[0] + 0.2 * R, S0[1] + 0.14 * R], S0, 60); for (let a = 125; a <= 415; a += 2) line.push(pol(cx, cy, R, a)); bz(S1, [S1[0] - 0.2 * R, S1[1] + 0.14 * R], [cx + R * 0.1, F], [cx + 380, F], 61);
  const cum = [0]; for (let i = 1; i < line.length; i++) cum.push(cum[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const total = cum[cum.length - 1], N = 236; let z = 1;
  for (let i = 0; i < N; i++) { const at = ((i + 0.5) / N) * total; while (cum[z] < at) z++; const a = line[z - 1], b = line[z], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d; const e = Math.min(at, total - at) / total, half = 10 + 27 * Math.min(1, Math.max(0, (e - 0.14) / 0.2)); const o = ((i % 3) - 1) * half + (rand() - 0.5) * half * 0.8; pts.push([a[0] + nx * o, a[1] + ny * o, Math.floor(rand() * 4)]); }
  pts.forEach((p, i) => { pts.map((q, j) => [Math.hypot(p[0] - q[0], p[1] - q[1]), j]).filter(([d, j]) => j > i && d < 46).sort((a, b) => a[0] - b[0]).slice(0, 4).forEach(([d, j]) => { s += k.path(`M${r1(p[0])} ${r1(p[1])}L${r1(pts[j][0])} ${r1(pts[j][1])}`, { stroke: "#8fa9de", sw: 0.65, op: r1(0.95 - d / 70) || 0.2 }); }); });
  const g = (x, y, t, z = 1) => t === 0 ? k.circ(x, y, 3.6 * z, { fill: "#ffffff", stroke: "none" }) : t === 1 ? `<path d="M${r1(x)} ${r1(y - 4.6 * z)}L${r1(x + 4.6 * z)} ${r1(y)}L${r1(x)} ${r1(y + 4.6 * z)}L${r1(x - 4.6 * z)} ${r1(y)}Z" fill="#6f9bff"/>` : t === 2 ? `<rect x="${r1(x - 3.4 * z)}" y="${r1(y - 3.4 * z)}" width="${r1(6.8 * z)}" height="${r1(6.8 * z)}" fill="#0b1224" stroke="#a9c3ff" stroke-width="1.3"/>` : k.circ(x, y, 3.6 * z, { fill: "#0b1224", stroke: "#ffffff", sw: 1.3 });
  pts.forEach(([x, y, t]) => (s += g(x, y, t)));
  [L("People", "人"), L("Knowledge", "知识"), L("Organisations", "组织"), L("Machines", "机器")].forEach((a, i) => { const x = 170 + i * 166; s += g(x, 542, i, 1.5) + k.t(x + 16, 547, a, { size: 14, w: 550 }); });
  s += k.t(450, 596, L("Many centres. No single point of command. The ring is open, because a connection can be left.", "多个中心，没有单一指挥点。环是开放的，因为连接可以离开。"), { size: 13.5, fill: P.mute, a: "middle" });
  return s;
} };
