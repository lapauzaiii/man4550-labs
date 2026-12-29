/* Week 12 Rent Model Lab model: least squares on the same 20 leases, with any mix of four variables. */
(function (root) {
  'use strict';
  const ROWS = [[0.8, 29, 0, 3, 22.09], [0.9, 21, 0, 3, 19.23], [1.0, 14, 1, 3, 46.76], [1.1, 16, 0, 4, 37.63], [1.2, 12, 1, 4, 35.92], [1.3, 28, 1, 5, 40.28], [1.45, 31, 0, 5, 34.21], [1.55, 22, 0, 6, 30.43], [1.65, 13, 0, 6, 46.87], [1.8, 24, 0, 7, 50.01], [1.9, 13, 0, 7, 46.06], [2.0, 16, 0, 7, 46.38], [2.15, 20, 1, 8, 64.91], [2.3, 2, 1, 8, 71.52], [2.4, 11, 1, 9, 66.53], [2.55, 18, 1, 9, 73.88], [2.65, 10, 1, 10, 72.63], [2.8, 8, 1, 10, 78.02], [2.9, 29, 1, 10, 57.16], [3.0, 18, 0, 11, 68.98]];
  const VARS = ['area', 'age', 'prime', 'parking'], LEASES = ROWS.map(([area, age, prime, parking, rent], i) => ({ id: i + 1, area, age, prime, parking, rent }));
  function invert(A) {
    const n = A.length, M = A.map((r, i) => [...r, ...r.map((_, j) => (i === j ? 1 : 0))]);
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      [M[c], M[p]] = [M[p], M[c]]; const d = M[c][c]; M[c] = M[c].map(v => v / d);
      for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c]; M[r] = M[r].map((v, k) => v - f * M[c][k]); }
    }
    return M.map(r => r.slice(n));
  }
  // Two-sided p-value of a t statistic: Simpson's rule on the t density from 0 to |t|.
  function pValue(t, df) {
    const lg = z => { const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.001208650973866179, -0.000005395239384953]; let y = z, x = z + 5.5; x -= (z + 0.5) * Math.log(x); let q = 1.000000000190015; c.forEach(v => { q += v / ++y; }); return -x + Math.log(2.5066282746310005 * q / z); };
    const k = Math.exp(lg((df + 1) / 2) - lg(df / 2)) / Math.sqrt(df * Math.PI), f = u => k * (1 + u * u / df) ** (-(df + 1) / 2), T = Math.min(Math.abs(t), 60), n = 2000, h = T / n;
    let s = f(0) + f(T); for (let i = 1; i < n; i++) s += f(i * h) * (i % 2 ? 4 : 2); return Math.max(0, 1 - 2 * s * h / 3);
  }
  function fit(use) {
    const X = LEASES.map(l => [1, ...use.map(v => l[v])]), y = LEASES.map(l => l.rent), n = y.length, k = use.length, m = k + 1;
    const XtX = Array.from({ length: m }, (_, i) => Array.from({ length: m }, (_, j) => X.reduce((s, r) => s + r[i] * r[j], 0))), inv = invert(XtX), Xty = Array.from({ length: m }, (_, i) => X.reduce((s, r, q) => s + r[i] * y[q], 0));
    const b = inv.map(r => r.reduce((s, v, j) => s + v * Xty[j], 0)), hat = X.map(r => r.reduce((s, v, j) => s + v * b[j], 0)), my = y.reduce((s, v) => s + v, 0) / n;
    const sse = y.reduce((s, v, i) => s + (v - hat[i]) ** 2, 0), sst = y.reduce((s, v) => s + (v - my) ** 2, 0), df = n - m, s2 = sse / df;
    return { use, intercept: b[0], coef: Object.fromEntries(use.map((v, i) => [v, b[i + 1]])), p: Object.fromEntries(use.map((v, i) => [v, pValue(b[i + 1] / Math.sqrt(s2 * inv[i + 1][i + 1]), df)])), r2: 1 - sse / sst, adj: 1 - (sse / df) / (sst / (n - 1)), se: Math.sqrt(s2), hat };
  }
  const predict = (f, x) => f.intercept + f.use.reduce((s, v) => s + f.coef[v] * x[v], 0);
  const api = { LEASES, VARS, fit, predict };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.W12Model = api;
})(this);
