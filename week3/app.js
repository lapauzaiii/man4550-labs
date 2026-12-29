/* Week 3 Feasible Region Lab page. Uses W3Model. Nothing is stored or sent. */
(() => {
  'use strict';
  const M = window.W3Model, $ = q => document.querySelector(q);
  const num = (n, d = 0) => n.toLocaleString('en-US', { maximumFractionDigits: d });
  const xy = n => (Math.abs(n - Math.round(n)) < 0.005 ? String(Math.round(n)) : n.toFixed(2));
  const pt = p => `(${xy(p[0])}, ${xy(p[1])})`;
  const usd = n => `$${n.toLocaleString('en-US', Math.abs(n - Math.round(n)) < 0.005 ? { maximumFractionDigits: 0 } : { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const clone = () => ({ ...M.BASE, margin: [...M.BASE.margin] });
  let s = clone();
  const F = [
    ['hoursMax', 'Driver-hours available', 60, 120, 1, n => num(n), () => s.hoursMax, v => { s.hoursMax = v; }],
    ['cargoMax', 'Cargo space (cubic feet)', 2400, 6000, 60, n => num(n), () => s.cargoMax, v => { s.cargoMax = v; }],
    ['mR', 'A residential route earns', 200, 1000, 20, usd, () => s.margin[0], v => { s.margin[0] = v; }],
    ['mC', 'A commercial route earns', 200, 1000, 20, usd, () => s.margin[1], v => { s.margin[1] = v; }],
  ];
  $('#sliders').innerHTML = F.map(([k, l, a, b, st]) => `<label for="${k}">${l}<output id="${k}-out" for="${k}"></output><input type="range" id="${k}" min="${a}" max="${b}" step="${st}"></label>`).join('');
  F.forEach(([k, , , , , , , set]) => $(`#${k}`).addEventListener('input', e => { set(Number(e.target.value)); update(); }));
  const sync = () => F.forEach(([k, , , , , , get]) => { $(`#${k}`).value = get(); });
  $('#reset').addEventListener('click', () => { s = clone(); sync(); update(); });
  document.querySelectorAll('[data-guess]').forEach(b => b.addEventListener('click', () => {
    b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#predict-out').innerHTML = `<p><strong>${b.dataset.guess === 'mix' ? 'Right.' : 'Not quite.'}</strong> The mix earns $11,200 a week. All commercial earns $10,080, all residential earns $8,400, and no routes earn nothing. The mix is the only corner that uses up both limits.</p>`;
    if ($('#explore').hidden) { $('#explore').hidden = false; sync(); }
    update();
  }));
  function update() {
    F.forEach(([k, , , , , fmt, get]) => { const t = fmt(get()); $(`#${k}-out`).textContent = t; $(`#${k}`).setAttribute('aria-valuetext', t); });
    const r = M.solve(s), change = r.best - 11200, tie = r.winners.length > 1;
    const zero = (v, scale) => Math.abs(v) < 1e-6 * scale;
    const hb = zero(r.hoursSlack, s.hoursMax), cb = zero(r.cargoSlack, s.cargoMax);
    const limits = hb && cb ? 'Driver-hours and cargo space are both used up.' : hb ? `Driver-hours are used up. Cargo space has ${num(r.cargoSlack)} cubic feet left over.` : `Cargo space is used up. ${num(r.hoursSlack, 2)} driver-hours are left over.`;
    $('#verdict').innerHTML = `<p class="big">${tie ? `${r.winners.map(pt).join(' and ')} tie at ${usd(r.best)} a week.` : `Best corner: ${pt(r.winners[0])}, earning ${usd(r.best)} a week.`}</p><p>${tie ? 'Every plan on the edge between them earns the same.' : limits}${Math.abs(change) > 0.005 ? ` That is ${usd(Math.abs(change))} ${change > 0 ? 'more' : 'less'} than the original plan.` : ''}</p>`;
    $('#corners').innerHTML = `<thead><tr><th scope="col">Corner (R, C)</th><th scope="col">Earns per week</th></tr></thead><tbody>${r.corners.map((p, i) => `<tr><th scope="row">${pt(p)}${r.winners.includes(p) ? ' best' : ''}</th><td class="num">${usd(r.vals[i])}</td></tr>`).join('')}</tbody>`;
    draw(r);
  }
  function draw(r) {
    const svg = $('#chart'), W = svg.clientWidth || 600, H = Math.min(440, Math.max(320, W * 0.7)), L = 46, R = 16, T = 16, B = 46, X = 42, Y = 52;
    const x = v => L + v / X * (W - L - R), y = v => H - B - v / Y * (H - T - B);
    let h = '';
    for (let v = 0; v <= 40; v += 10) h += `<line x1="${x(v)}" x2="${x(v)}" y1="${T}" y2="${H - B}" stroke="currentColor" opacity=".12"/><text x="${x(v)}" y="${H - 26}" text-anchor="middle">${v}</text>`;
    for (let v = 0; v <= 50; v += 10) h += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity=".12"/><text x="${L - 7}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    h += `<text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle">Residential routes (R)</text><text x="${L + 4}" y="${T + 8}">Commercial routes (C)</text>`;
    h += `<polygon points="${r.corners.map(p => `${x(p[0])},${y(p[1])}`).join(' ')}" style="fill:var(--action);opacity:.22"/>`;
    const line = (co, max, css, dash) => `<line x1="${x(max / co[0])}" y1="${y(0)}" x2="${x(0)}" y2="${y(max / co[1])}" style="stroke:${css}" stroke-width="3" ${dash ? 'stroke-dasharray="9 5"' : ''}/>`;
    h += line(s.hours, s.hoursMax, 'var(--navy-2)', false) + line(s.cargo, s.cargoMax, 'var(--action-text)', true);
    const w = r.winners[0];
    // Equal-earnings line through the best corner, clipped to the plot.
    const [mr, mc] = s.margin, Z = r.best, ends = [[Z / mr, 0], [0, Z / mc]].map(([a, b], i) => i === 0 && a > X ? [X, (Z - mr * X) / mc] : i === 1 && b > Y ? [(Z - mc * Y) / mr, Y] : [a, b]);
    h += `<line x1="${x(ends[0][0])}" y1="${y(ends[0][1])}" x2="${x(ends[1][0])}" y2="${y(ends[1][1])}" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 4"/>`;
    r.corners.forEach(p => { const b = r.winners.includes(p); h += `<circle cx="${x(p[0])}" cy="${y(p[1])}" r="${b ? 9 : 5}" style="fill:${b ? 'var(--accent)' : 'var(--bg)'};stroke:var(--text)" stroke-width="2"/>`; });
    h += `<text x="${x(w[0]) + 13}" y="${y(w[1]) - 9}" style="font-weight:700">${pt(w)}</text>`;
    svg.style.height = `${H}px`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = h;
    $('#chartNote').textContent = `Solid line: driver-hours. Dashed line: cargo space. Shaded area: plans that meet both limits. Dotted line: plans that would earn ${usd(r.best)}. Large dot: the best corner.`;
  }
  window.addEventListener('resize', () => { if (!$('#explore').hidden) update(); });
})();
