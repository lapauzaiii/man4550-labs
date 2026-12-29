/* Week 5 Sensitivity Lab page. Uses W5Model. Nothing is stored or sent. */
(() => {
  'use strict';
  const M = window.W5Model, $ = q => document.querySelector(q);
  const num = (n, d = 0) => n.toLocaleString('en-US', { maximumFractionDigits: d });
  const usd = n => `${n < -0.005 ? '−' : ''}$${Math.abs(n).toLocaleString('en-US', Math.abs(n - Math.round(n)) < 0.005 ? { maximumFractionDigits: 0 } : { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const START = { bought: 0, fee: 4, budget: 93300 }; let s = { ...START };
  const F = [['bought', 'Hours to buy', 0, 150, 5, n => num(n)], ['fee', 'Fee per hour', 1, 8, 0.5, usd], ['budget', 'Weekly budget', 91500, 96000, 100, usd]];
  $('#sliders').innerHTML = F.map(([k, l, a, b, st]) => `<label for="${k}">${l}<output id="${k}-out" for="${k}"></output><input type="range" id="${k}" min="${a}" max="${b}" step="${st}"></label>`).join('');
  F.forEach(([k]) => $(`#${k}`).addEventListener('input', e => { s[k] = Number(e.target.value); update(); }));
  $('#reset').addEventListener('click', () => { s = { ...START }; update(); });
  const WHY = { 0: 'Each hour adds $5.50 and costs $4, so some hours are worth buying.', 100: 'The first 100 hours add $550 and cost $400, for a net gain of $150.', 150: 'Only the first 100 hours add revenue. The last 50 would cost $200 and add nothing.' };
  document.querySelectorAll('[data-guess]').forEach(b => b.addEventListener('click', () => {
    b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#predict-out').innerHTML = `<p><strong>${b.dataset.guess === '100' ? 'Right.' : 'Not quite.'}</strong> ${WHY[b.dataset.guess]}</p>`;
    $('#explore').hidden = false; update();
  }));
  const range = n => (Number.isFinite(n) ? num(n) : 'No limit');
  function update() {
    F.forEach(([k, , , , , f]) => { $(`#${k}`).value = s[k]; $(`#${k}-out`).textContent = f(s[k]); $(`#${k}`).setAttribute('aria-valuetext', f(s[k])); });
    const h = 3050 + s.bought, r = M.buy(s.bought, s.fee, 3050, s.budget), hs = M.shadow(h, s.budget, 'hours'), bs = M.shadow(h, s.budget, 'budget');
    const next = hs.price <= 0 ? 'The next hour would add nothing.' : `The next hour would add ${usd(hs.price)} and cost ${usd(s.fee)}. ${hs.price > s.fee ? 'It is worth buying.' : hs.price === s.fee ? 'It breaks even.' : 'It is not worth buying.'}`;
    $('#verdict').innerHTML = `<p class="big">${s.bought ? `Net gain: ${usd(r.net)} a week` : 'No hours bought yet'}</p><p>${s.bought ? `${num(s.bought)} hours add ${usd(r.gain)} in revenue and cost ${usd(r.cost)}. ` : ''}${next}</p>`;
    $('#report').innerHTML = `<thead><tr><th scope="col">Limit</th><th scope="col">Available</th><th scope="col">Shadow price</th><th scope="col">Allowable increase</th><th scope="col">Allowable decrease</th></tr></thead><tbody><tr><th scope="row">Staff hours</th><td class="num">${num(h)}</td><td class="num">${usd(hs.price)}</td><td class="num">${range(hs.up)}</td><td class="num">${range(hs.down)}</td></tr><tr><th scope="row">Budget ($)</th><td class="num">${num(s.budget)}</td><td class="num">${usd(bs.price)}</td><td class="num">${range(bs.up)}</td><td class="num">${range(bs.down)}</td></tr></tbody>`;
    draw(h);
  }
  function draw(h) {
    const svg = $('#chart'), W = svg.clientWidth || 600, H = 300, L = 74, R = 18, T = 16, B = 46, a = 2950, b = 3300;
    const kink = 1500 + (s.budget - 57000) / 22, lo = M.val(a, s.budget), hi = M.val(b, s.budget), pad = 300;
    const x = v => L + (v - a) / (b - a) * (W - L - R), y = v => H - B - (v - lo + pad) / (hi - lo + 2 * pad) * (H - T - B);
    let o = ''; const step = W < 480 ? 100 : 50;
    for (let v = a; v <= b; v += step) o += `<text x="${x(v)}" y="${H - 26}" text-anchor="middle">${num(v)}</text>`;
    const tick = 500; for (let v = Math.ceil((lo - pad) / tick) * tick; v <= hi + pad; v += tick) o += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity=".12"/><text x="${L - 7}" y="${y(v) + 4}" text-anchor="end">$${num(v)}</text>`;
    const k = Math.min(kink, b); o += `<polyline points="${[[a, lo], [k, M.val(k, s.budget)], [b, hi]].map(([p, q]) => `${x(p)},${y(q)}`).join(' ')}" fill="none" style="stroke:var(--action)" stroke-width="4"/>`;
    if (kink < b) o += `<line x1="${x(kink)}" x2="${x(kink)}" y1="${T}" y2="${H - B}" stroke="currentColor" stroke-dasharray="4 4"/><text x="${x(kink) + (kink > 3200 ? -6 : 6)}" y="${H - B - 8}" text-anchor="${kink > 3200 ? 'end' : 'start'}">Budget runs out</text>`;
    o += `<circle cx="${x(h)}" cy="${y(M.val(h, s.budget))}" r="8" style="fill:var(--accent);stroke:var(--text)" stroke-width="2"/><text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle">Staff hours available</text>`;
    svg.style.height = `${H}px`; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = o;
    $('#chartNote').textContent = `The dot is the current plan. The line rises $5.50 for each hour until ${num(kink)} hours. After that it is flat, because the budget is the only limit.`;
  }
  window.addEventListener('resize', () => { if (!$('#explore').hidden) update(); });
})();
