/* Week 3 lab model: corners of a two-variable LP with two "at most" limits.
   s = { margin:[r,c], hours:[r,c], cargo:[r,c], hoursMax, cargoMax } */
(function (root) {
  'use strict';
  const EPS = 1e-7;
  const BASE = { margin: [420, 560], hours: [3, 5], cargo: [180, 120], hoursMax: 90, cargoMax: 3600 };
  const fits = (s, [r, c]) => r >= -EPS && c >= -EPS && s.hours[0] * r + s.hours[1] * c <= s.hoursMax + EPS * s.hoursMax && s.cargo[0] * r + s.cargo[1] * c <= s.cargoMax + EPS * s.cargoMax;
  const value = (s, [r, c]) => s.margin[0] * r + s.margin[1] * c;
  function crossing(s) {
    const [a, b] = s.hours, [d, e] = s.cargo, det = a * e - b * d;
    if (Math.abs(det) < EPS) return null;
    return [(s.hoursMax * e - b * s.cargoMax) / det, (a * s.cargoMax - d * s.hoursMax) / det];
  }
  // Feasible corners in order around the region, starting at the origin.
  function corners(s) {
    const pts = [[0, 0], [s.hoursMax / s.hours[0], 0], [s.cargoMax / s.cargo[0], 0], crossing(s), [0, s.hoursMax / s.hours[1]], [0, s.cargoMax / s.cargo[1]]];
    const out = [];
    for (const p of pts) if (p && fits(s, p) && !out.some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-6)) out.push(p);
    return out.sort((p, q) => Math.atan2(p[1], p[0]) - Math.atan2(q[1], q[0]) || p[0] - q[0]).sort((p, q) => (Math.hypot(...p) < EPS ? -1 : 0) - (Math.hypot(...q) < EPS ? -1 : 0));
  }
  function solve(s) {
    const cs = corners(s), vals = cs.map(p => value(s, p)), best = Math.max(...vals);
    const winners = cs.filter((_, i) => Math.abs(vals[i] - best) < 1e-6 * Math.max(1, best));
    const p = winners[0];
    return { corners: cs, vals, best, winners, hoursSlack: s.hoursMax - s.hours[0] * p[0] - s.hours[1] * p[1], cargoSlack: s.cargoMax - s.cargo[0] * p[0] - s.cargo[1] * p[1] };
  }
  const api = { BASE, corners, crossing, solve, fits, value };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.W3Model = api;
})(this);
