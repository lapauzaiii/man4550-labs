/* Week 14 Board Decision Lab model: three all-or-nothing projects, in thousands of dollars. */
(function (root) {
  'use strict';
  const PROJECTS = [{ id: 'L', name: 'Logistics', cost: 950, npv: 430 }, { id: 'P', name: 'Properties', cost: 880, npv: 355 }, { id: 'S', name: 'Professional Services', cost: 620, npv: 240 }], LATE = 1020;
  function sets(budget = 2400, onTime = 1) {
    const all = [];
    for (let m = 0; m < 8; m++) {
      const pick = PROJECTS.filter((_, i) => m & (1 << i)), cost = pick.reduce((s, p) => s + p.cost, 0), npv = pick.reduce((s, p) => s + p.npv, 0), risk = pick.some(p => p.id === 'L') ? (1 - onTime) * LATE : 0;
      all.push({ ids: pick.map(p => p.id).join(''), names: pick.map(p => p.name), cost, npv, value: npv - risk, fits: cost <= budget });
    }
    return all.sort((a, b) => b.value - a.value);
  }
  const best = (budget, onTime) => sets(budget, onTime).find(s => s.fits);
  const api = { PROJECTS, LATE, sets, best };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.W14Model = api;
})(this);
