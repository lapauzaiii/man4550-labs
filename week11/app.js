/* Week 11 Rent Forecast Lab page. Uses W11Model. Nothing is stored or sent. */
(() => {
  'use strict';
  const M = window.W11Model, $ = q => document.querySelector(q), usd = v => `$${(Math.round(v * 10) * 100).toLocaleString('en-US')}`;
  const START = { a: 20, b: 10, x: 2.2 }; let s = { ...START }, shown = false;
  const LINE = [['a', 'Start of the line (intercept, $K)', 0, 40, 1, v => v.toFixed(1)], ['b', 'Rent for each extra 1,000 sq ft (slope, $K)', 0, 40, 0.5, v => v.toFixed(1)]];
  const SPACE = [['x', 'Area of the space (sq ft)', 0.8, 6, 0.1, v => (Math.round(v * 10) * 100).toLocaleString('en-US')]];
  const draw = ([k, l, lo, hi, st]) => `<label for="${k}">${l}<output id="${k}-out" for="${k}"></output><input type="range" id="${k}" min="${lo}" max="${hi}" step="${st}"></label>`;
  $('#sliders').innerHTML = LINE.map(draw).join(''); $('#space').innerHTML = SPACE.map(draw).join('');
  [...LINE, ...SPACE].forEach(([k]) => $(`#${k}`).addEventListener('input', e => { s[k] = Number(e.target.value); update(); }));
  $('#best').addEventListener('click', () => { shown = true; update(); });
  $('#reset').addEventListener('click', () => { s = { ...START }; shown = false; update(); });
  document.querySelectorAll('[data-guess]').forEach(b => b.addEventListener('click', () => {
    b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#predict-out').innerHTML = `<p><strong>${b.dataset.guess === '9' ? 'Right.' : 'Not quite.'}</strong> Even the best line misses by about $8,600 a year on a typical lease. Now see how close you can come.</p>`;
    $('#explore').hidden = false; update();
  }));
  function update() {
    [...LINE, ...SPACE].forEach(([k, , , , , f]) => { $(`#${k}`).value = s[k]; $(`#${k}-out`).textContent = f(s[k]); });
    const mine = M.score(s), top = M.best(), t = M.score(top), close = mine.typical - t.typical;
    $('#verdict').innerHTML = `<p class="big">Your typical miss: ${usd(mine.typical)}</p><p>${close < 0.3 ? 'That is almost as good as a line can be.' : close < 2 ? 'You are close. Small changes to both sliders may help.' : 'You can do better. Try to run the line through the middle of the points.'}</p>${shown ? `<p><strong>Best line: ${top.a.toFixed(2)} + ${top.b.toFixed(2)} × area.</strong> Its typical miss is ${usd(t.typical)}, and R² is ${t.r2.toFixed(2)}. Its largest miss is Lease ${t.worst.id}, at ${usd(Math.abs(t.worst.r))} ${t.worst.r < 0 ? 'below' : 'above'} the line.</p>` : ''}`;
    const p = M.predict(s.x);
    $('#forecast').innerHTML = p.outside
      ? `<p class="big">The line says ${usd(p.y)}. Do not use it.</p><p>The largest lease in the data is 3,000 square feet. This space is past the edge, and nothing here shows what happens there.</p>`
      : `<p class="big">About ${usd(p.y)} a year</p><p>8.40 + 22.50(${s.x.toFixed(1)}) = ${p.y.toFixed(2)}. A rough 95% range is ${usd(p.low)} to ${usd(p.high)}.</p>`;
    chart(top);
  }
  function chart(top) {
    const svg = $('#chart'), W = svg.clientWidth || 600, H = 320, L = 46, R = 12, T = 14, B = 46, x = v => L + v / 3.4 * (W - L - R), y = v => H - B - Math.max(0, Math.min(100, v)) / 100 * (H - T - B); let o = '';
    for (let v = 0; v <= 100; v += 20) o += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity=".15"/><text x="${L - 6}" y="${y(v) + 5}" text-anchor="end">${v}</text>`;
    for (let v = 0; v <= 3; v++) o += `<text x="${x(v)}" y="${H - 26}" text-anchor="middle">${v}</text>`;
    const seg = (l, st) => { const lim = v => (l.b ? (v - l.a) / l.b : 9), e = Math.min(3.4, Math.max(0, lim(100))); return `<line x1="${x(0)}" y1="${y(l.a)}" x2="${x(e)}" y2="${y(l.a + l.b * e)}" ${st}/>`; };
    M.LEASES.forEach(l => { o += `<line x1="${x(l.x)}" x2="${x(l.x)}" y1="${y(l.y)}" y2="${y(s.a + s.b * l.x)}" stroke="currentColor" opacity=".35"/><circle cx="${x(l.x)}" cy="${y(l.y)}" r="5" style="fill:var(--action)"/>`; });
    o += seg(s, 'stroke="currentColor" stroke-width="2.5"'); if (shown) o += seg(top, 'stroke="currentColor" stroke-width="2.5" stroke-dasharray="8 6"');
    o += `<line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="currentColor" opacity=".5"/><text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle">Area (thousands of sq ft)</text><text x="${L}" y="${T - 2}">Rent ($K)</text>`;
    svg.style.height = `${H}px`; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = o;
    $('#chartNote').textContent = `Each dot is one lease. The solid line is yours, and each thin vertical line is a miss.${shown ? ' The dashed line is the best line.' : ''}`;
  }
  window.addEventListener('resize', () => { if (!$('#explore').hidden) update(); });
})();
