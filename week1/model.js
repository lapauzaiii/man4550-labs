/* Week 1 lab model: compare two cost structures. Pure functions; also loaded by tests. */
(function (root) {
  'use strict';
  // Ceiling that ignores floating-point noise on an exact result.
  const up = x => Math.ceil(x - 1e-9);
  function option(price, fixed, variable, volume) {
    const cm = price - variable;
    const never = !(cm > 1e-9);
    const breakEven = never ? Infinity : up(fixed / cm);
    const profit = volume * cm - fixed;
    return { cm, never, breakEven, profit, safety: volume - breakEven, safetyPct: volume > 0 ? (volume - breakEven) / volume : NaN };
  }
  // Volume where both options earn the same profit. Null when the lines never cross at a positive volume.
  function crossover(a, b) {
    const dv = a.variable - b.variable, df = b.fixed - a.fixed;
    if (Math.abs(dv) < 1e-9) return null;
    const q = df / dv;
    return q > 0 ? q : null;
  }
  function compare(s) {
    const a = option(s.price, s.fixedA, s.variableA, s.volume);
    const b = option(s.price, s.fixedB, s.variableB, s.volume);
    const cross = crossover({ fixed: s.fixedA, variable: s.variableA }, { fixed: s.fixedB, variable: s.variableB });
    const gap = b.profit - a.profit;
    return { a, b, cross, gap, best: Math.abs(gap) < 0.005 ? 'tie' : gap > 0 ? 'B' : 'A' };
  }
  const api = { option, crossover, compare };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.W1Model = api;
})(this);
