/* Week 8 Network Lab page. Uses W8Model. Nothing is stored or sent. */
(() => {
  'use strict';
  const M = window.W8Model, $ = q => document.querySelector(q), num = n => n.toLocaleString('en-US');
  const usd = n => `${n < -0.005 ? '−' : ''}$${Math.abs(n).toLocaleString('en-US', Number.isInteger(n) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const START = { space: 0, rent: 1.5, b: 310 }; let s = { ...START };
  const F = [['space', 'Space to lease (units)', 0, 250, 10, num], ['rent', 'Rent per unit', 0.25, 4, 0.25, usd], ['b', 'Client B demand', 250, 400, 10, num]];
  $('#sliders').innerHTML = F.map(([k, l, a, b, st]) => `<label for="${k}">${l}<output id="${k}-out" for="${k}"></output><input type="range" id="${k}" min="${a}" max="${b}" step="${st}"></label>`).join('');
  F.forEach(([k]) => $(`#${k}`).addEventListener('input', e => { s[k] = Number(e.target.value); update(); }));
  $('#reset').addEventListener('click', () => { s = { ...START }; update(); });
  const WHY = { 80: 'The first 80 units save $3 each, which is more than the $1.50 rent. Later units save only $1.', 150: 'The first 80 units save $3 each. The other 70 save only $1 each and cost $1.50, so they lose money.', 200: 'The first 80 units save $3 each. The other 120 save only $1 each and cost $1.50, so they lose money.' };
  document.querySelectorAll('[data-guess]').forEach(b => b.addEventListener('click', () => {
    b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#predict-out').innerHTML = `<p><strong>${b.dataset.guess === '80' ? 'Right.' : 'Not quite.'}</strong> ${WHY[b.dataset.guess]}</p>`;
    $('#explore').hidden = false; update();
  }));
  function update() {
    F.forEach(([k, , , , , f]) => { $(`#${k}`).value = s[k]; $(`#${k}-out`).textContent = f(s[k]); $(`#${k}`).setAttribute('aria-valuetext', f(s[k])); });
    const D = [220, s.b, 270, 180], r = M.lease(s.space, s.rent, D), next = M.lease(s.space + 1, s.rent, D).saving - r.saving;
    const say = next <= 0 ? 'The next unit of space would save nothing.' : `The next unit would save ${usd(next)} and cost ${usd(s.rent)}. ${next > s.rent ? 'It is worth leasing.' : next === s.rent ? 'It breaks even.' : 'It is not worth leasing.'}`;
    $('#verdict').innerHTML = `<p class="big">${s.space ? `Net gain: ${usd(r.net)} a week` : 'No space leased yet'}</p><p>${s.space ? `${num(s.space)} units save ${usd(r.saving)} and cost ${usd(r.rent)} in rent. ` : ''}${say}</p>`;
    $('#plan').innerHTML = `<thead><tr><th scope="col">From</th>${M.NET.clients.map(c => `<th scope="col">Client ${c}</th>`).join('')}<th scope="col">Unused</th></tr></thead><tbody>${M.NET.dcs.map((d, i) => `<tr><th scope="row">${d}</th>${r.plan.x[i].map(v => `<td class="num">${num(v)}</td>`).join('')}<td class="num">${num(r.plan.idle[i])}</td></tr>`).join('')}<tr><th scope="row">Through Baymeadows</th><td class="num">0</td><td class="num">${num(r.plan.dock)}</td><td class="num">0</td><td class="num">0</td><td></td></tr></tbody>`;
    $('#planNote').textContent = `Shipping cost: ${usd(r.plan.cost)} a week, before rent. Units through Baymeadows start in Jacksonville.`;
    draw(D);
  }
  function draw(D) {
    const svg = $('#chart'), W = svg.clientWidth || 600, H = 300, L = 58, R = 18, T = 16, B = 46, X = 250, pts = [];
    for (let v = 0; v <= X; v += 10) pts.push([v, M.lease(v, 0, D).saving]);
    const Y = Math.max(400, Math.ceil(pts[pts.length - 1][1] / 100) * 100), x = v => L + v / X * (W - L - R), y = v => H - B - v / Y * (H - T - B);
    let o = ''; for (let v = 0; v <= Y; v += 100) o += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity=".12"/><text x="${L - 7}" y="${y(v) + 4}" text-anchor="end">$${v}</text>`;
    for (let v = 0; v <= X; v += 50) o += `<text x="${x(v)}" y="${H - 26}" text-anchor="middle">${v}</text>`;
    const end = Math.min(X, Y / s.rent);
    o += `<polyline points="${pts.map(([a, b]) => `${x(a)},${y(b)}`).join(' ')}" fill="none" style="stroke:var(--action)" stroke-width="4"/><line x1="${x(0)}" y1="${y(0)}" x2="${x(end)}" y2="${y(end * s.rent)}" stroke="currentColor" stroke-width="2" stroke-dasharray="7 5"/>`;
    o += `<circle cx="${x(s.space)}" cy="${y(M.lease(s.space, 0, D).saving)}" r="8" style="fill:var(--accent);stroke:var(--text)" stroke-width="2"/><text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle">Space leased (units a week)</text>`;
    svg.style.height = `${H}px`; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = o;
    $('#chartNote').textContent = 'The solid line is what the space saves. The dashed line is the rent. The best lease is where the solid line is farthest above the dashed line. The dot is your choice.';
  }
  window.addEventListener('resize', () => { if (!$('#explore').hidden) update(); });
})();
