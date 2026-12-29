/* Week 1 Break-Even Lab page. Uses W1Model. Nothing is stored or sent.
   Inputs are sliders held near the Cowford van numbers on purpose: this is a place to explore, not a general calculator. */
(() => {
  'use strict';
  const M = window.W1Model;
  const $ = s => document.querySelector(s);
  const money = (n, d = 2) => `${n < -0.004 ? '−' : ''}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })}`;
  const num = n => Math.round(n).toLocaleString('en-US');
  const BASE = { volume: 5000, price: 1.85, fixedA: 2400, variableA: 0.38, fixedB: 4800, variableB: 0.22 };
  const FIELDS = [
    ['volume', 'Deliveries per month', 0, 30000, 500, num],
    ['price', 'Revenue per delivery', 1.4, 2.4, 0.05, money],
    ['fixedA', 'Lease: fixed cost per month', 1200, 4200, 100, n => money(n, 0)],
    ['variableA', 'Lease: cost per delivery', 0.2, 0.7, 0.02, money],
    ['fixedB', 'Buy: fixed cost per month', 2400, 7200, 100, n => money(n, 0)],
    ['variableB', 'Buy: cost per delivery', 0.1, 0.5, 0.02, money],
  ];
  const s = { ...BASE };
  $('#sliders').innerHTML = FIELDS.map(([k, label, min, max, step]) =>
    `<label for="${k}">${label}<output id="${k}-out" for="${k}"></output><input type="range" id="${k}" min="${min}" max="${max}" step="${step}"></label>`).join('');
  FIELDS.forEach(([k]) => $(`#${k}`).addEventListener('input', e => { s[k] = Number(e.target.value); update(); }));
  $('#reset').addEventListener('click', () => { Object.assign(s, BASE); sync(); update(); });
  function sync() { FIELDS.forEach(([k]) => { $(`#${k}`).value = s[k]; }); }

  document.querySelectorAll('[data-guess]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('[data-guess]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const right = b.dataset.guess === 'A';
    $('#predict-out').innerHTML = `<p><strong>${right ? 'Right.' : 'Not quite.'}</strong> The lease earns $4,950 a month and the purchased van earns $3,350. Buying saves $0.16 per delivery, or $800 at this volume. That does not cover its extra $2,400 in fixed cost.</p><p>Now find what would change the answer.</p>`;
    if ($('#explore').hidden) { $('#explore').hidden = false; sync(); update(); }
  }));

  function update() {
    FIELDS.forEach(([k, , , , , fmt]) => { const t = fmt(s[k]); $(`#${k}-out`).textContent = t; $(`#${k}`).setAttribute('aria-valuetext', t); });
    const r = M.compare(s);
    const name = { A: 'The lease', B: 'The purchased van' };
    $('#verdict').innerHTML = `<p class="big">${r.best === 'tie' ? 'Both vans earn the same profit.' : `${name[r.best]} earns ${money(Math.abs(r.gap), 0)} more a month.`}</p><p>${crossText(r)}</p>`;
    const row = (label, f) => `<tr><th scope="row">${label}</th><td class="num">${f(r.a)}</td><td class="num">${f(r.b)}</td></tr>`;
    $('#numbers').innerHTML = `<thead><tr><th scope="col">Result</th><th scope="col">A: lease</th><th scope="col">B: buy</th></tr></thead><tbody>${
      row('Contribution margin', o => money(o.cm)) + row('Break-even (deliveries)', o => o.never ? 'None' : num(o.breakEven)) + row(`Profit at ${num(s.volume)}`, o => money(o.profit, 0)) + row('Margin of safety', o => s.volume === 0 ? 'n/a' : o.safety >= 0 ? `${num(o.safety)} (${(o.safetyPct * 100).toFixed(1)}%)` : 'Below break-even')}</tbody>`;
    draw(r);
    drawGap(r);
  }
  function crossText(r) {
    if (r.cross === null) return 'The profit lines do not cross. One van is better at every volume, or the two never differ by volume.';
    const lowFixed = s.fixedA <= s.fixedB ? 'the lease' : 'buying';
    const other = lowFixed === 'the lease' ? 'buying' : 'the lease';
    return `The lines cross at ${num(r.cross)} deliveries a month. Below that, ${lowFixed} earns more. Above it, ${other} does.`;
  }
  // Second chart: the profit gap alone. The two profit lines run close together, so this shows the crossing clearly.
  function drawGap(r) {
    const svg = $('#gap'), W = svg.clientWidth || 600, H = 230, L = 66, R = 14, T = 14, B = 44;
    const xmax = Math.max(20000, Math.min(40000, (r.cross || 0) * 1.25), s.volume * 1.05);
    const g = q => q * (r.b.cm - r.a.cm) - (s.fixedB - s.fixedA);
    const lim = Math.max(Math.abs(g(0)), Math.abs(g(xmax)), 500) * 1.15;
    const x = q => L + q / xmax * (W - L - R), y = v => T + (lim - v) / (2 * lim) * (H - T - B);
    const step = xmax > 25000 ? 10000 : 5000, ys = lim > 8000 ? 5000 : lim > 3000 ? 2000 : 1000;
    let h = '';
    for (let q = 0; q <= xmax; q += step) h += `<text x="${x(q)}" y="${H - 24}" text-anchor="middle">${num(q)}</text>`;
    h += `<text x="${(L + W - R) / 2}" y="${H - 5}" text-anchor="middle">Deliveries per month</text>`;
    for (let v = -Math.floor(lim / ys) * ys; v <= lim; v += ys) h += `<text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${money(v, 0)}</text><line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity="${v ? .12 : .6}"/>`;
    h += `<text x="${W - R - 4}" y="${T + 12}" text-anchor="end">Buying earns more</text><text x="${W - R - 4}" y="${H - B - 8}" text-anchor="end">The lease earns more</text>`;
    h += `<line x1="${x(0)}" y1="${y(g(0))}" x2="${x(xmax)}" y2="${y(g(xmax))}" style="stroke:var(--action-text)" stroke-width="3"/>`;
    h += `<line x1="${x(s.volume)}" x2="${x(s.volume)}" y1="${T}" y2="${H - B}" stroke="currentColor" stroke-dasharray="3 4" opacity=".6"/>`;
    if (r.cross !== null && r.cross <= xmax) h += `<circle cx="${x(r.cross)}" cy="${y(0)}" r="7" style="fill:var(--bg);stroke:var(--text)" stroke-width="3"/>`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = h;
    $('#gapNote').textContent = `Profit from buying minus profit from leasing. At ${num(s.volume)} deliveries, the difference is ${money(g(s.volume), 0)} a month.`;
  }
  function draw(r) {
    const svg = $('#chart');
    const W = svg.clientWidth || 600, H = 300, L = 66, R = 14, T = 14, B = 44;
    const xmax = Math.max(20000, Math.min(40000, (r.cross || 0) * 1.25), s.volume * 1.05);
    const p = (o, f, q) => q * o.cm - f;
    const ys = [p(r.a, s.fixedA, 0), p(r.b, s.fixedB, 0), p(r.a, s.fixedA, xmax), p(r.b, s.fixedB, xmax)];
    const ymin = Math.min(...ys, 0) * 1.1, ymax = Math.max(...ys, 1000) * 1.05;
    const x = q => L + q / xmax * (W - L - R), y = v => T + (ymax - v) / (ymax - ymin) * (H - T - B);
    const step = xmax > 25000 ? 10000 : 5000;
    let h = '';
    for (let q = 0; q <= xmax; q += step) h += `<text x="${x(q)}" y="${H - 24}" text-anchor="middle">${num(q)}</text>`;
    h += `<text x="${(L + W - R) / 2}" y="${H - 5}" text-anchor="middle">Deliveries per month</text>`;
    const ystep = ymax > 30000 ? 20000 : 10000;
    for (let v = 0; v <= ymax; v += ystep) h += `<text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${money(v, 0)}</text><line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity="${v ? .12 : .5}"/>`;
    const line = (o, f, css, dash) => `<line x1="${x(0)}" y1="${y(p(o, f, 0))}" x2="${x(xmax)}" y2="${y(p(o, f, xmax))}" style="stroke:${css}" stroke-width="3" ${dash ? 'stroke-dasharray="9 5"' : ''}/>`;
    h += line(r.a, s.fixedA, 'var(--navy-2)', false) + line(r.b, s.fixedB, 'var(--action-text)', true);
    h += `<line x1="${x(s.volume)}" x2="${x(s.volume)}" y1="${T}" y2="${H - B}" stroke="currentColor" stroke-dasharray="3 4" opacity=".6"/>`;
    if (r.cross !== null && r.cross <= xmax) h += `<circle cx="${x(r.cross)}" cy="${y(p(r.a, s.fixedA, r.cross))}" r="7" style="fill:var(--bg);stroke:var(--text)" stroke-width="3"/>`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = h;
    $('#chartNote').textContent = `Monthly profit. Solid line: lease. Dashed line: buy. The dotted vertical line marks ${num(s.volume)} deliveries. ${crossText(r)}`;
  }
  window.addEventListener('resize', () => { if (!$('#explore').hidden) update(); });
})();
