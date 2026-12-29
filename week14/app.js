/* Week 14 Board Decision Lab page. Uses W14Model. Nothing is stored or sent. */
(() => {
  'use strict';
  const M = window.W14Model, $ = q => document.querySelector(q), K = v => `${v < 0 ? '−' : ''}$${Math.round(Math.abs(v)).toLocaleString('en-US')}K`;
  const label = s => (!s.names.length ? 'Fund nothing' : s.names.length === 3 ? 'All three' : s.names.join(' and '));
  const START = { budget: 2400, on: 86 }; let s = { ...START };
  const F = [['budget', 'Budget', 1400, 2600, 50, v => `$${v.toLocaleString('en-US')}K`], ['on', 'Chance that the warehouse is on time', 60, 100, 1, v => `${v}%`]];
  $('#sliders').innerHTML = F.map(([k, l, a, b, st]) => `<label for="${k}">${l}<output id="${k}-out" for="${k}"></output><input type="range" id="${k}" min="${a}" max="${b}" step="${st}"></label>`).join('');
  F.forEach(([k]) => $(`#${k}`).addEventListener('input', e => { s[k] = Number(e.target.value); update(); }));
  $('#reset').addEventListener('click', () => { s = { ...START }; update(); });
  document.querySelectorAll('[data-guess]').forEach(b => b.addEventListener('click', () => {
    b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#predict-out').innerHTML = `<p><strong>${b.dataset.guess === 'PS' ? 'Right.' : 'Not quite.'}</strong> At 75%, the expected loss is 0.25 × $1,020K = $255K. Logistics and Properties fall to $530K. Properties and Professional Services stay at $595K.</p>`;
    $('#explore').hidden = false; update();
  }));
  function update() {
    F.forEach(([k, , , , , f]) => { $(`#${k}`).value = s[k]; $(`#${k}-out`).textContent = f(s[k]); $(`#${k}`).setAttribute('aria-valuetext', f(s[k])); });
    const all = M.sets(s.budget, s.on / 100), fit = all.filter(x => x.fits), b = fit[0], n = fit[1];
    $('#verdict').innerHTML = `<p class="big">Best set: ${label(b)}</p><p>It adds ${K(b.value)} after schedule risk and costs ${K(b.cost)}. That leaves ${K(s.budget - b.cost)}. The next best set is ${label(n)}, at ${K(n.value)}, so the lead is ${K(b.value - n.value)}.</p>`;
    $('#sets').innerHTML = `<thead><tr><th scope="col">Set</th><th scope="col" class="num">Cost</th><th scope="col" class="num">NPV</th><th scope="col" class="num">After schedule risk</th><th scope="col">Fits?</th></tr></thead><tbody>${all.map(x => `<tr><th scope="row">${label(x)}${x === b ? ' (best)' : ''}</th><td class="num">${K(x.cost)}</td><td class="num">${K(x.npv)}</td><td class="num">${K(x.value)}</td><td>${x.fits ? 'Yes' : 'No'}</td></tr>`).join('')}</tbody>`;
    draw();
  }
  // How the value of each pair changes with the chance of being on time.
  function draw() {
    const svg = $('#chart'), W = svg.clientWidth || 600, H = 300, L = 50, R = 14, T = 20, B = 46, x = v => L + (v - 60) / 40 * (W - L - R), y = v => H - B - (v - 200) / 700 * (H - T - B); let o = '';
    for (let v = 200; v <= 800; v += 200) o += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity=".15"/><text x="${L - 6}" y="${y(v) + 5}" text-anchor="end">${v}</text>`;
    for (let v = 60; v <= 100; v += 10) o += `<text x="${x(v)}" y="${H - 26}" text-anchor="middle">${v}%</text>`;
    const at = (npv, l, p) => npv - (l ? (1 - p / 100) * M.LATE : 0), line = (npv, l, st) => `<line x1="${x(60)}" y1="${y(at(npv, l, 60))}" x2="${x(100)}" y2="${y(at(npv, l, 100))}" ${st}/>`;
    o += line(785, true, 'style="stroke:var(--action);stroke-width:3.5"') + line(595, false, 'stroke="currentColor" stroke-width="2.5" stroke-dasharray="9 6"') + line(670, true, 'stroke="currentColor" stroke-width="2" stroke-dasharray="2 5"');
    o += `<line x1="${x(s.on)}" x2="${x(s.on)}" y1="${T}" y2="${H - B}" stroke="currentColor" opacity=".6"/><line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="currentColor" opacity=".5"/><text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle">Chance of being on time</text><text x="${L}" y="${T - 6}">Value ($K)</text>`;
    svg.style.height = `${H}px`; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = o;
    $('#chartNote').textContent = 'Solid line: Logistics and Properties. Dashed line: Properties and Professional Services. Dotted line: Logistics and Professional Services. The vertical line is your chance of being on time. The first two lines cross at about 81%.';
  }
  window.addEventListener('resize', () => { if (!$('#explore').hidden) update(); });
})();
