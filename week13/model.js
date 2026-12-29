/* Week 13 Decision Lab model: the Cowford warehouse. Payoffs in thousands of dollars. */
(function (root) {
  'use strict';
  const PLANS = [{ id: 'full', name: 'Full expansion', pay: [1180, 340, -610] }, { id: 'phased', name: 'Phased expansion', pay: [740, 410, -180] }, { id: 'wait', name: 'Wait', pay: [260, 190, 60] }], LATE = 1020;
  // strong and weak are probabilities; moderate is what is left. onTime applies to the full expansion only.
  function solve(strong = 0.3, weak = 0.25, onTime = 1) {
    const pr = [strong, 1 - strong - weak, weak], hit = (1 - onTime) * LATE, pay = PLANS.map(p => p.pay.map(v => v - (p.id === 'full' ? hit : 0)));
    const emv = pay.map(r => r.reduce((s, v, i) => s + v * pr[i], 0)), top = Math.max(...emv), perfect = pr.reduce((s, q, i) => s + q * Math.max(...pay.map(r => r[i])), 0);
    return { pr, hit, emv, best: emv.indexOf(top), perfect, evpi: Math.max(0, perfect - top) };
  }
  const api = { PLANS, LATE, solve };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.W13Model = api;
})(this);
