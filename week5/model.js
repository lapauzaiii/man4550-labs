/* Week 5 Sensitivity Lab model. Shadow prices come from re-solving the staffing model near the current plan. */
(function (root) {
  'use strict';
  const LP = typeof module !== 'undefined' && module.exports ? require('../week4/model.js') : root.LPModel;
  const val = (hours, budget) => LP.staff({ hours, budget }).value;
  // What one more unit is worth, and how far that value lasts in each direction.
  function shadow(hours, budget, which) {
    const f = d => (which === 'hours' ? val(hours + d, budget) : val(hours, budget + d)), z = f(0), step = which === 'hours' ? 0.5 : 5;
    const up = (f(step) - z) / step;
    const reach = (dir, max) => { // farthest change that still follows the same slope
      const ok = d => Math.abs(f(dir * d) - z - dir * d * up) < 0.01; if (ok(max)) return Infinity;
      let a = 0, b = max; for (let i = 0; i < 44; i++) { const m = (a + b) / 2; if (ok(m)) a = m; else b = m; } return a;
    };
    const big = which === 'hours' ? [6000, hours - 1500] : [200000, budget - 57000];
    return { price: Math.abs(up) < 1e-6 ? 0 : up, up: reach(1, big[0]), down: reach(-1, big[1]) };
  }
  const buy = (n, fee, hours = 3050, budget = 93300) => { const gain = val(hours + n, budget) - val(hours, budget); return { gain, cost: n * fee, net: gain - n * fee }; };
  const api = { val, shadow, buy, BASE: { hours: 3050, budget: 93300, fee: 4 } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.W5Model = api;
})(this);
