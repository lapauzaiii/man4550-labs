/* Week 6 Portfolio Lab model: choose whole packages under a budget. Amounts are in thousands of dollars. */
(function (root) {
  'use strict';
  const ITEMS = [
    { id: 'F1', name: 'Autonomous yard tractors', cost: 760, value: 315, port: false },
    { id: 'F2', name: 'Telematics retrofit', cost: 520, value: 210, port: false },
    { id: 'F3', name: 'Cold-chain dock sensors', cost: 910, value: 390, port: true },
    { id: 'F4', name: 'Maintenance analytics', cost: 430, value: 150, port: false },
    { id: 'F5', name: 'EV charging bay', cost: 690, value: 275, port: true },
  ];
  const sum = (s, k) => s.reduce((t, i) => t + ITEMS[i][k], 0);
  const meets = (s, budget, rule) => sum(s, 'cost') <= budget && (!rule || s.some(i => ITEMS[i].port));
  function best(budget, rule = true) {
    let top = null;
    for (let m = 0; m < 32; m++) { const s = [0, 1, 2, 3, 4].filter(i => m >> i & 1); if (meets(s, budget, rule) && (!top || sum(s, 'value') > top.value)) top = { set: s, value: sum(s, 'value'), cost: sum(s, 'cost') }; }
    return top;
  }
  const ranked = [0, 1, 2, 3, 4].sort((a, b) => ITEMS[b].value / ITEMS[b].cost - ITEMS[a].value / ITEMS[a].cost);
  function greedy(budget) { const s = []; let left = budget; for (const i of ranked) if (ITEMS[i].cost <= left) { s.push(i); left -= ITEMS[i].cost; } return { set: s, value: sum(s, 'value'), cost: sum(s, 'cost') }; }
  function relaxed(budget) { const x = [0, 0, 0, 0, 0]; let left = budget; for (const i of ranked) { x[i] = Math.min(1, left / ITEMS[i].cost); left -= x[i] * ITEMS[i].cost; if (left <= 1e-9) break; } return { x, value: x.reduce((t, v, i) => t + v * ITEMS[i].value, 0) }; }
  const api = { ITEMS, best, greedy, relaxed, ranked, sum, meets };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.W6Model = api;
})(this);
