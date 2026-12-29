/* Week 9 Project Schedule Lab model: an office renovation at Cowford Properties. Times in weeks, costs in thousands of dollars. */
(function (root) {
  'use strict';
  const ACTS = [
    { id: 'A', name: 'Get permits', time: 3, after: [], rate: 5, max: 1 },
    { id: 'B', name: 'Demolition', time: 2, after: ['A'], rate: 0, max: 0 },
    { id: 'C', name: 'Electrical work', time: 4, after: ['B'], rate: 3, max: 2 },
    { id: 'D', name: 'Plumbing', time: 3, after: ['B'], rate: 2.5, max: 1 },
    { id: 'E', name: 'Order fixtures', time: 6, after: ['A'], rate: 1, max: 2 },
    { id: 'F', name: 'Walls and finishes', time: 4, after: ['C', 'D'], rate: 4, max: 2 },
    { id: 'G', name: 'Install fixtures', time: 2, after: ['E', 'F'], rate: 6, max: 1 },
    { id: 'H', name: 'Final inspection', time: 1, after: ['G'], rate: 0, max: 0 },
  ];
  function schedule(cut = {}, late = {}) {
    const r = {}; let end = 0, cost = 0;
    ACTS.forEach(a => { const t = a.time - (cut[a.id] || 0) + (late[a.id] || 0), es = Math.max(0, ...a.after.map(k => r[k].ef)); r[a.id] = { t, es, ef: es + t }; end = Math.max(end, es + t); cost += (cut[a.id] || 0) * a.rate; });
    [...ACTS].reverse().forEach(a => { const n = ACTS.filter(b => b.after.includes(a.id)), lf = n.length ? Math.min(...n.map(b => r[b.id].ls)) : end; Object.assign(r[a.id], { lf, ls: lf - r[a.id].t, slack: lf - r[a.id].t - r[a.id].es }); });
    return { end, cost, acts: r, critical: ACTS.filter(a => r[a.id].slack === 0).map(a => a.id) };
  }
  function cheapest(target) {
    let best = null;
    const go = (i, cut) => { if (i === ACTS.length) { const s = schedule(cut); if (s.end <= target && (!best || s.cost < best.cost)) best = { cut, cost: s.cost, end: s.end }; return; } for (let k = 0; k <= ACTS[i].max; k++) go(i + 1, { ...cut, [ACTS[i].id]: k }); };
    go(0, {}); return best;
  }
  const api = { ACTS, schedule, cheapest };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.W9Model = api;
})(this);
