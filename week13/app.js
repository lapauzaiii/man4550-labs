/* Week 13 Decision Lab page. Uses W13Model. Nothing is stored or sent. */
(() => {
  'use strict';
  const M = window.W13Model, $ = q => document.querySelector(q), K = v => `${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US', { maximumFractionDigits: 1 })}K`;
  const START = { strong: 30, weak: 25, late: 100 }; let s = { ...START };
  const F = [['strong', 'Chance of strong demand', 0, 100], ['weak', 'Chance of weak demand', 0, 100], ['late', 'Chance that the full expansion is on time', 50, 100]];
  $('#sliders').innerHTML = F.map(([k, l, a, b]) => `<label for="${k}">${l}<output id="${k}-out" for="${k}"></output><input type="range" id="${k}" min="${a}" max="${b}" step="1"></label>`).join('');
  // The three chances must add to 100, so one slider gives way when the other needs the room.
  F.forEach(([k]) => $(`#${k}`).addEventListener('input', e => { s[k] = Number(e.target.value); if (k === 'strong') s.weak = Math.min(s.weak, 100 - s.strong); if (k === 'weak') s.strong = Math.min(s.strong, 100 - s.weak); update(); }));
  $('#reset').addEventListener('click', () => { s = { ...START }; update(); });
  document.querySelectorAll('[data-guess]').forEach(b => b.addEventListener('click', () => {
    b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#predict-out').innerHTML = `<p><strong>${b.dataset.guess === '32' ? 'Right.' : 'Not quite.'}</strong> At 32%, the full expansion already has the higher expected value. Try it below, and then add the risk of being late.</p>`;
    $('#explore').hidden = false; update();
  }));
  function update() {
    F.forEach(([k]) => { $(`#${k}`).value = s[k]; $(`#${k}-out`).textContent = `${s[k]}%`; $(`#${k}`).setAttribute('aria-valuetext', `${s[k]} percent`); });
    const r = M.solve(s.strong / 100, s.weak / 100, s.late / 100), next = [...r.emv].sort((a, b) => b - a);
    $('#verdict').innerHTML = `<p class="big">Highest expected value: ${M.PLANS[r.best].name}</p><p>${K(r.emv[r.best])}, which is ${K(next[0] - next[1])} ahead of the next plan. Moderate demand has the other ${100 - s.strong - s.weak}%.</p><p>Knowing the demand in advance would be worth at most ${K(r.evpi)}.</p>${r.hit ? `<p>The risk of being late takes ${K(r.hit)} from the full expansion.</p>` : ''}`;
    draw(r);
    $('#pay').innerHTML = `<thead><tr><th scope="col">Plan</th><th scope="col" class="num">Strong (${s.strong}%)</th><th scope="col" class="num">Moderate (${100 - s.strong - s.weak}%)</th><th scope="col" class="num">Weak (${s.weak}%)</th><th scope="col" class="num">Expected value</th></tr></thead><tbody>${M.PLANS.map((p, i) => `<tr><th scope="row">${p.name}</th>${p.pay.map(v => `<td class="num">${K(v)}</td>`).join('')}<td class="num"><strong>${K(r.emv[i])}</strong></td></tr>`).join('')}</tbody>`;
  }
  function draw(r) {
    const svg = $('#chart'), W = svg.clientWidth || 600, row = 62, H = 3 * row + 34, lo = Math.min(-100, ...r.emv), hi = Math.max(400, ...r.emv), x = v => 10 + (v - lo) / (hi - lo) * (W - 110); let o = '';
    M.PLANS.forEach((p, i) => { const y = i * row + 8, v = r.emv[i], a = Math.min(x(0), x(v)), w = Math.max(2, Math.abs(x(v) - x(0))); o += `<text x="10" y="${y + 14}">${p.name}</text><rect x="${a}" y="${y + 21}" width="${w}" height="24" style="${i === r.best ? 'fill:var(--action)' : 'fill:var(--bg);stroke:var(--action);stroke-width:2'}"/><text x="${Math.max(x(0), x(v)) + 8}" y="${y + 39}">${K(Math.round(v))}</text>`; });
    o += `<line x1="${x(0)}" x2="${x(0)}" y1="26" y2="${3 * row}" stroke="currentColor" stroke-width="1.5"/><text x="${x(0)}" y="${H - 8}" text-anchor="middle">$0</text>`;
    svg.style.height = `${H}px`; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = o;
    $('#chartNote').textContent = 'Each bar is an average over many tries. The solid bar is the highest. The board will get one of the payoffs in the table, not the average.';
  }
  window.addEventListener('resize', () => { if (!$('#explore').hidden) update(); });
})();
