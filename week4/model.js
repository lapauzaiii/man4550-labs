/* Small exact linear programming solver used by the Week 4 and Week 5 labs, and the staffing model.
   It checks every corner of the feasible region, which is practical for a few variables.
   rows: [{ a: [coefficients], sign: '<=' or '>=', b }]; lo: lower bounds. */
(function (root) {
  'use strict';
  const EPS = 1e-6, dot = (u, v) => u.reduce((t, x, i) => t + x * v[i], 0);
  function gauss(A, b) {
    const n = b.length, M = A.map((r, i) => [...r, b[i]]);
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      if (Math.abs(M[p][c]) < 1e-9) return null;
      [M[c], M[p]] = [M[p], M[c]];
      for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
    }
    return M.map((r, i) => r[n] / r[i]);
  }
  const holds = (r, x) => { const v = dot(r.a, x), t = EPS * Math.max(1, Math.abs(r.b)); return r.sign === '<=' ? v <= r.b + t : v >= r.b - t; };
  function solve(c, rows, sense = 'max') {
    const n = c.length, all = [...rows, ...c.map((_, i) => ({ a: c.map((__, j) => (i === j ? 1 : 0)), sign: '>=', b: 0 }))];
    let best = null, winners = [];
    const pick = (start, chosen) => {
      if (chosen.length === n) {
        const x = gauss(chosen.map(i => all[i].a), chosen.map(i => all[i].b));
        if (!x || !all.every(r => holds(r, x))) return;
        const z = dot(c, x), better = best === null || (sense === 'max' ? z > best + EPS * 100 : z < best - EPS * 100);
        if (better) { best = z; winners = [x]; } else if (Math.abs(z - best) <= EPS * 100 && !winners.some(w => w.every((v, i) => Math.abs(v - x[i]) < 1e-4))) winners.push(x);
        return;
      }
      for (let i = start; i < all.length; i++) pick(i + 1, [...chosen, i]);
    };
    pick(0, []);
    return best === null ? { feasible: false } : { feasible: true, value: best, x: winners[0], winners };
  }
  // Cowford Professional Services: Consultants, Analysts, Coordinators, Support.
  const PS = { names: ['Consultants', 'Analysts', 'Coordinators', 'Support'], rate: [95, 72, 58, 44], cost: [52, 38, 30, 22], min: [400, 600, 300, 200], hours: 3200, budget: 93300 };
  function rowsFor({ hours = PS.hours, budget = PS.budget, hoursSign = '<=', budgetSign = '<=', minSign = '>=' } = {}) {
    return [{ a: [1, 1, 1, 1], sign: hoursSign, b: hours }, { a: PS.cost, sign: budgetSign, b: budget }, ...PS.min.map((b, i) => ({ a: PS.min.map((_, j) => (i === j ? 1 : 0)), sign: minSign, b }))];
  }
  function staff(o = {}) {
    const r = solve(PS.rate, rowsFor(o), o.sense || 'max');
    if (!r.feasible) return r;
    // When plans tie, show the one that keeps Coordinators at the minimum.
    r.x = [...r.winners].sort((p, q) => p[2] - q[2] || q[3] - p[3])[0];
    r.hoursUsed = r.x.reduce((a, b) => a + b, 0); r.budgetUsed = dot(PS.cost, r.x);
    return r;
  }
  const api = { solve, staff, rowsFor, PS, dot };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LPModel = api;
})(this);
