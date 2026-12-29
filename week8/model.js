/* Week 8 Network Lab model: Cowford Logistics network with an optional stop at Baymeadows.
   Finds the lowest-cost plan by sending units along the cheapest open path, one batch at a time (successive shortest paths). */
(function (root) {
  'use strict';
  const NET = { dcs: ['Jacksonville', 'Orlando', 'Tampa'], clients: ['A', 'B', 'C', 'D'], cost: [[4, 8, 9, 11], [7, 5, 4, 6], [10, 8, 5, 3]], supply: [420, 380, 300], demand: [220, 310, 270, 180], dock: { toDock: 1, out: { 1: 4 } } };
  function solve({ space = 0, supply = NET.supply, demand = NET.demand } = {}) {
    const S = 0, DC = i => 1 + i, IN = 4, OUT = 5, CL = j => 6 + j, T = 10, N = 11, E = [];
    const add = (a, b, cap, cost, tag) => { E.push({ a, b, cap, cost, flow: 0, tag }, { a: b, b: a, cap: 0, cost: -cost, flow: 0 }); };
    supply.forEach((v, i) => add(S, DC(i), v, 0));
    demand.forEach((v, j) => add(CL(j), T, v, 0));
    NET.cost.forEach((r, i) => r.forEach((c, j) => add(DC(i), CL(j), 1e6, c, [i, j])));
    if (space > 0) { add(DC(0), IN, 1e6, NET.dock.toDock); add(IN, OUT, space, 0, 'dock'); Object.entries(NET.dock.out).forEach(([j, c]) => add(OUT, CL(Number(j)), 1e6, c)); }
    let cost = 0, sent = 0;
    for (;;) {
      const d = Array(N).fill(Infinity), via = Array(N).fill(-1); d[S] = 0;
      for (let k = 0; k < N; k++) E.forEach((e, q) => { if (e.cap - e.flow > 0 && d[e.a] + e.cost < d[e.b]) { d[e.b] = d[e.a] + e.cost; via[e.b] = q; } });
      if (d[T] === Infinity) break;
      let push = Infinity; for (let v = T; v !== S; v = E[via[v]].a) push = Math.min(push, E[via[v]].cap - E[via[v]].flow);
      for (let v = T; v !== S; v = E[via[v]].a) { E[via[v]].flow += push; E[via[v] ^ 1].flow -= push; }
      cost += push * d[T]; sent += push;
    }
    const x = NET.cost.map(r => r.map(() => 0)); let dock = 0;
    E.forEach(e => { if (Array.isArray(e.tag)) x[e.tag[0]][e.tag[1]] = e.flow; if (e.tag === 'dock') dock = e.flow; });
    const idle = supply.map((v, i) => v - x[i].reduce((a, b) => a + b, 0) - (i === 0 ? dock : 0));
    return { cost, x, dock, idle, feasible: sent === demand.reduce((a, b) => a + b, 0) };
  }
  function cheapestFirst() {
    const s = [...NET.supply], d = [...NET.demand]; let cost = 0;
    NET.cost.flatMap((r, i) => r.map((c, j) => [c, i, j])).sort((a, b) => a[0] - b[0]).forEach(([c, i, j]) => { const q = Math.min(s[i], d[j]); s[i] -= q; d[j] -= q; cost += c * q; });
    return cost;
  }
  // What a lease of `space` units saves each week, before and after rent.
  function lease(space, rent, demand = NET.demand) { const a = solve({ demand }), b = solve({ space, demand }); return { saving: a.cost - b.cost, rent: space * rent, net: a.cost - b.cost - space * rent, plan: b }; }
  const api = { NET, solve, cheapestFirst, lease };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.W8Model = api;
})(this);
