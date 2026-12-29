/* Week 10 Promise Date Lab page. Uses W10Model. Nothing is stored or sent. */
(() => {
  'use strict';
  const M = window.W10Model, $ = q => document.querySelector(q), pct = v => `${Math.round(v * 100)}%`;
  const START = { week: 20, g: 8 }; let s = { ...START }, runs = null;
  const F = [['week', 'Promise the end of week', 17, 23, 0.1, v => v.toFixed(1)], ['g', 'Worst case for climate control (weeks)', 5, 12, 1, v => String(v)]];
  $('#sliders').innerHTML = F.map(([k, l, a, b, st]) => `<label for="${k}">${l}<output id="${k}-out" for="${k}"></output><input type="range" id="${k}" min="${a}" max="${b}" step="${st}"></label>`).join('');
  F.forEach(([k]) => $(`#${k}`).addEventListener('input', e => { s[k] = Number(e.target.value); if (k === 'g' && runs) runs = M.simulate(s.g); update(); }));
  $('#reset').addEventListener('click', () => { s = { ...START }; runs = null; update(); });
  $('#run').addEventListener('click', () => { runs = M.simulate(s.g); update(); });
  document.querySelectorAll('[data-guess]').forEach(b => b.addEventListener('click', () => {
    b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#predict-out').innerHTML = `<p><strong>${b.dataset.guess === '50' ? 'Right.' : 'Not quite.'}</strong> The expected date is the middle. About half the time, the project runs past it.</p>`;
    $('#explore').hidden = false; update();
  }));
  function update() {
    F.forEach(([k, , , , , f]) => { $(`#${k}`).value = s[k]; $(`#${k}-out`).textContent = f(s[k]); $(`#${k}`).setAttribute('aria-valuetext', k === 'g' ? `${s[k]} weeks` : `week ${f(s[k])}`); });
    const p = M.pert(s.g), c = p.chance(s.week), z = (s.week - p.mean) / p.sd, miss = 1 - c, one = Math.round(1 / miss);
    $('#verdict').innerHTML = `<p class="big">Formula: about ${pct(c)}</p><p>Z = (${s.week.toFixed(1)} − ${p.mean.toFixed(2)}) ÷ ${p.sd.toFixed(2)} = ${z.toFixed(2).replace('-', '−')}. ${miss < 0.005 ? 'You would almost never miss this date.' : one >= 2 ? `You would miss this date about 1 time in ${one}.` : 'You would miss this date more often than not.'}</p>${runs ? `<p><strong>5,000 runs: about ${pct(runs.chance(s.week))}.</strong> Electrical work (D) became critical in ${pct(runs.viaD)} of them.</p>` : ''}${s.week > 20 ? '<p>This date is after week 20, when the client needs the space.</p>' : ''}`;
    $('#sim').hidden = !runs; if (runs) draw();
  }
  function draw() {
    const svg = $('#chart'), W = svg.clientWidth || 600, H = 300, L = 20, R = 14, T = 16, B = 46, a = 14, z = 26, step = 0.25, n = (z - a) / step, bins = Array(n).fill(0);
    runs.ends.forEach(e => { const i = Math.floor((e - a) / step); if (i >= 0 && i < n) bins[i]++; });
    const top = Math.max(...bins), x = v => L + (v - a) / (z - a) * (W - L - R), h = c => c / top * (H - T - B); let o = '';
    bins.forEach((c, i) => { if (!c) return; const v = a + i * step, ok = v + step <= s.week + 1e-9; o += `<rect x="${x(v) + 0.5}" y="${H - B - h(c)}" width="${Math.max(1, x(v + step) - x(v) - 1)}" height="${h(c)}" style="${ok ? 'fill:var(--action)' : 'fill:var(--bg);stroke:var(--action)'}"/>`; });
    for (let v = a; v <= z; v += 2) o += `<text x="${x(v)}" y="${H - 26}" text-anchor="middle">${v}</text>`;
    o += `<line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="currentColor" opacity=".4"/><line x1="${x(s.week)}" x2="${x(s.week)}" y1="${T}" y2="${H - B}" stroke="currentColor" stroke-width="2" stroke-dasharray="7 5"/><text x="${x(s.week) + 7}" y="${T + 10}">Promise</text><text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle">Finish date (week)</text>`;
    svg.style.height = `${H}px`; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = o;
    $('#chartNote').textContent = `Each bar counts the runs that finished in that quarter week. Solid bars finished by your date: ${pct(runs.chance(s.week))} of the runs. Outlined bars were late.`;
  }
  window.addEventListener('resize', () => { if (!$('#explore').hidden) update(); });
})();
