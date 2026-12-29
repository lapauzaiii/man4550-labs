/* Week 11 Rent Forecast Lab model: 20 Cowford Properties leases. Area in thousands of sq ft, rent in $K a year. */
(function (root) {
  'use strict';
  const LEASES = [[0.8, 22.09], [0.9, 19.23], [1.0, 46.76], [1.1, 37.63], [1.2, 35.92], [1.3, 40.28], [1.45, 34.21], [1.55, 30.43], [1.65, 46.87], [1.8, 50.01], [1.9, 46.06], [2.0, 46.38], [2.15, 64.91], [2.3, 71.52], [2.4, 66.53], [2.55, 73.88], [2.65, 72.63], [2.8, 78.02], [2.9, 57.16], [3.0, 68.98]].map(([x, y], i) => ({ id: i + 1, x, y }));
  const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
  function best() {
    const mx = mean(LEASES.map(l => l.x)), my = mean(LEASES.map(l => l.y));
    const sxy = LEASES.reduce((s, l) => s + (l.x - mx) * (l.y - my), 0), sxx = LEASES.reduce((s, l) => s + (l.x - mx) ** 2, 0);
    return { b: sxy / sxx, a: my - sxy / sxx * mx };
  }
  // Typical miss of any line: the standard error formula, with n - 2 on the bottom.
  function score(line) {
    const miss = LEASES.map(l => ({ id: l.id, r: l.y - (line.a + line.b * l.x) })), sse = miss.reduce((s, m) => s + m.r ** 2, 0), my = mean(LEASES.map(l => l.y)), sst = LEASES.reduce((s, l) => s + (l.y - my) ** 2, 0);
    return { sse, typical: Math.sqrt(sse / (LEASES.length - 2)), r2: 1 - sse / sst, worst: miss.reduce((m, v) => (Math.abs(v.r) > Math.abs(m.r) ? v : m)) };
  }
  // The line used in the reading, with rounded coefficients.
  const ROUNDED = { a: 8.4, b: 22.5, s: 8.62 };
  const predict = x => { const y = ROUNDED.a + ROUNDED.b * x; return { y, low: y - 2 * ROUNDED.s, high: y + 2 * ROUNDED.s, outside: x < 0.8 || x > 3 }; };
  const api = { LEASES, best, score, predict, ROUNDED };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.W11Model = api;
})(this);
