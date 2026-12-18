/**
 * The search shown on the OneYi page. It runs in the visitor's browser on an invented problem:
 * eight yes-or-no choices whose effects interact, 256 states in all. It is a teaching model of
 * the method (Gaussian process, Hamming kernel, lower confidence bound), not OneYi's own code,
 * and its numbers are not measurements.
 */
export const BITS = 8;
export const STATES = 1 << BITS;

function generator(seed: number) {
  let value = seed >>> 0;
  return () => { value = (value + 0x6d2b79f5) >>> 0; let t = value; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const bit = (state: number, i: number) => ((state >> i) & 1 ? 1 : -1);
export const distance = (a: number, b: number) => { let x = a ^ b, n = 0; while (x) { n += x & 1; x >>= 1; } return n; };

export type Landscape = { cost: number[]; best: number; interactions: [number, number][]; rank: number[] };
export function landscape(seed: number): Landscape {
  const random = generator(seed), main = Array.from({ length: BITS }, () => (random() - 0.5) * 1.1);
  const interactions: [number, number][] = []; const weight: number[] = [];
  while (interactions.length < 6) { const a = Math.floor(random() * BITS), b = Math.floor(random() * BITS); if (a < b && !interactions.some(([x, y]) => x === a && y === b)) { interactions.push([a, b]); weight.push((random() < 0.5 ? -1 : 1) * (0.5 + random() * 0.7)); } }
  const raw = Array.from({ length: STATES }, (_, s) => main.reduce((sum, w, i) => sum + w * bit(s, i), 0) + interactions.reduce((sum, [a, b], i) => sum + weight[i] * bit(s, a) * bit(s, b), 0));
  const low = Math.min(...raw), high = Math.max(...raw), cost = raw.map((value) => (value - low) / (high - low));
  const order = cost.map((_, s) => s).sort((a, b) => cost[a] - cost[b]), rank = new Array<number>(STATES);
  order.forEach((state, i) => { rank[state] = i + 1; });
  return { cost, best: order[0], interactions, rank };
}

/** Solve K a = y for a small symmetric positive matrix, returning the lower Cholesky factor too. */
function factor(K: number[][]) {
  const n = K.length, L = K.map((row) => row.map(() => 0));
  for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { let sum = K[i][j]; for (let k = 0; k < j; k++) sum -= L[i][k] * L[j][k]; L[i][j] = i === j ? Math.sqrt(Math.max(sum, 1e-9)) : sum / L[j][j]; }
  return L;
}
function forward(L: number[][], b: number[]) { const x: number[] = []; for (let i = 0; i < b.length; i++) { let sum = b[i]; for (let k = 0; k < i; k++) sum -= L[i][k] * x[k]; x.push(sum / L[i][i]); } return x; }

export type Step = { state: number; reason: "start" | "explore" | "exploit" };
/** Five fixed starting points, then one measurement at a time where the model expects most. */
export function search(cost: readonly number[], budget: number, seed: number): Step[] {
  const random = generator(seed ^ 0x9e37), steps: Step[] = [], seen = new Set<number>();
  while (steps.length < Math.min(5, budget)) { const state = Math.floor(random() * STATES); if (!seen.has(state)) { seen.add(state); steps.push({ state, reason: "start" }); } }
  const kernel = (a: number, b: number) => Math.exp(-distance(a, b) / 2.6);
  while (steps.length < budget) {
    const xs = steps.map((step) => step.state), ys = xs.map((state) => cost[state]), mean = ys.reduce((a, b) => a + b, 0) / ys.length;
    const scale = Math.sqrt(ys.reduce((a, b) => a + (b - mean) ** 2, 0) / ys.length) || 1;
    const L = factor(xs.map((a, i) => xs.map((b, j) => kernel(a, b) + (i === j ? 1e-4 : 0)))), w = forward(L, ys.map((y) => (y - mean) / scale));
    let chosen = -1, bound = Infinity, predicted = 0;
    for (let state = 0; state < STATES; state++) { if (seen.has(state)) continue; const v = forward(L, xs.map((x) => kernel(state, x))); const mu = v.reduce((a, value, i) => a + value * w[i], 0), sd = Math.sqrt(Math.max(1 - v.reduce((a, value) => a + value * value, 0), 0)); if (mu - 1.1 * sd < bound) { bound = mu - 1.1 * sd; chosen = state; predicted = mu; } }
    seen.add(chosen); steps.push({ state: chosen, reason: predicted * scale + mean < Math.min(...ys) + 0.08 ? "exploit" : "explore" });
  }
  return steps;
}
/** Neighbouring cells of the drawing differ by one choice. */
export const gray = (n: number) => n ^ (n >> 1);
