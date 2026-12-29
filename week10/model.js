/* Week 10 Promise Date Lab model: the Cowford Logistics warehouse expansion. Times in weeks. */
(function (root) {
  'use strict';
  const ACTS = [['A', [], 2, 3, 4], ['B', ['A'], 1, 2, 3], ['E', ['A'], 2, 3, 5], ['C', ['B'], 3, 5, 7], ['D', ['B'], 4, 4, 6], ['F', ['C', 'E'], 1, 2, 4], ['G', ['C', 'D'], 3, 4, 8], ['H', ['F', 'G'], 2, 3, 4], ['I', ['H'], 1, 1, 2]].map(([id, after, a, m, b]) => ({ id, after, a, m, b }));
  // Normal curve area to the left of z (Zelen and Severo approximation, error below 0.0000001).
  function phi(z) { const t = 1 / (1 + 0.2316419 * Math.abs(z)), p = Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z >= 0 ? 1 - p : p; }
  const withG = b => ACTS.map(x => (x.id === 'G' ? { ...x, b } : x));
  function pass(acts, time) {
    const ef = {}, ls = {}, t = {}; let end = 0;
    acts.forEach((x, i) => { t[x.id] = time(x, i); ef[x.id] = Math.max(0, ...x.after.map(k => ef[k])) + t[x.id]; end = Math.max(end, ef[x.id]); });
    [...acts].reverse().forEach(x => { const n = acts.filter(y => y.after.includes(x.id)); ls[x.id] = (n.length ? Math.min(...n.map(y => ls[y.id])) : end) - t[x.id]; });
    return { end, critical: acts.filter(x => Math.abs(ls[x.id] - ef[x.id] + t[x.id]) < 1e-9).map(x => x.id) };
  }
  function pert(gWorst = 8) {
    const acts = withG(gWorst), p = pass(acts, x => (x.a + 4 * x.m + x.b) / 6);
    const v = acts.filter(x => p.critical.includes(x.id)).reduce((s, x) => s + ((x.b - x.a) / 6) ** 2, 0);
    return { mean: p.end, sd: Math.sqrt(v), critical: p.critical, chance: w => phi((w - p.end) / Math.sqrt(v)) };
  }
  // Runs the project n times. Each activity draws a time between its best and worst case (beta-PERT). The seed keeps results the same for everyone.
  function simulate(gWorst = 8, n = 5000, seed = 2027) {
    let s = seed; const u = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const norm = () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());
    const gamma = k => { const d = k - 1 / 3, c = 1 / Math.sqrt(9 * d); for (;;) { const x = norm(), v = (1 + c * x) ** 3; if (v > 0 && Math.log(1 - u()) < x * x / 2 + d - d * v + d * Math.log(v)) return d * v; } };
    const acts = withG(gWorst), draw = x => { const p = gamma(1 + 4 * (x.m - x.a) / (x.b - x.a)), q = gamma(1 + 4 * (x.b - x.m) / (x.b - x.a)); return x.a + (x.b - x.a) * p / (p + q); };
    const ends = []; let viaD = 0;
    for (let i = 0; i < n; i++) { const r = pass(acts, draw); ends.push(r.end); if (r.critical.includes('D')) viaD++; }
    ends.sort((a, b) => a - b);
    return { ends, viaD: viaD / n, chance: w => ends.filter(e => e <= w).length / n };
  }
  const api = { ACTS, phi, pert, simulate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.W10Model = api;
})(this);
