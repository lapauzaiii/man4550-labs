/* Week 12 Rent Model Lab page. Uses W12Model. Nothing is stored or sent. */
(() => {
  'use strict';
  const M = window.W12Model, $ = q => document.querySelector(q), usd = v => `$${(Math.round(v * 10) * 100).toLocaleString('en-US')}`, num = (v, d = 2) => v.toFixed(d).replace('-', '−');
  const NAME = { area: 'Area (thousands of sq ft)', age: 'Age (years)', prime: 'Prime location (1 or 0)', parking: 'Parking spaces' };
  const START = { area: 1.8, age: 15, prime: 1, parking: 7 }; let use = ['area'], x = { ...START };
  $('#vars').innerHTML = M.VARS.map(v => `<p style="margin:0"><label class="check"><input type="checkbox" value="${v}" id="use-${v}"> ${NAME[v]}</label></p>`).join('');
  document.querySelectorAll('#vars input').forEach(b => b.addEventListener('change', () => { use = M.VARS.filter(v => $(`#use-${v}`).checked); update(); }));
  const S = [['area', 'Area (sq ft)', 0.8, 3, 0.1, v => (Math.round(v * 10) * 100).toLocaleString('en-US')], ['age', 'Building age (years)', 2, 31, 1, String], ['prime', 'Prime location', 0, 1, 1, v => (v ? 'Yes' : 'No')], ['parking', 'Parking spaces', 3, 11, 1, String]];
  $('#sliders').innerHTML = S.map(([k, l, a, b, st]) => `<label for="${k}">${l}<output id="${k}-out" for="${k}"></output><input type="range" id="${k}" min="${a}" max="${b}" step="${st}"></label>`).join('');
  S.forEach(([k]) => $(`#${k}`).addEventListener('input', e => { x[k] = Number(e.target.value); update(); }));
  $('#reset').addEventListener('click', () => { use = ['area']; x = { ...START }; update(); });
  document.querySelectorAll('[data-guess]').forEach(b => b.addEventListener('click', () => {
    b.parentElement.querySelectorAll('button').forEach(q => q.setAttribute('aria-pressed', String(q === b)));
    $('#predict-out').innerHTML = `<p><strong>${b.dataset.guess === 'up' ? 'Right.' : 'Not quite.'}</strong> R² never falls when you add a variable, even one that does not help. Adjusted R² can fall. Watch both below.</p>`;
    $('#explore').hidden = false; update();
  }));
  function update() {
    M.VARS.forEach(v => { $(`#use-${v}`).checked = use.includes(v); });
    S.forEach(([k, , , , , f]) => { $(`#${k}`).value = x[k]; $(`#${k}-out`).textContent = f(x[k]); $(`#${k}`).setAttribute('aria-valuetext', f(x[k])); });
    if (!use.length) { $('#stats').innerHTML = '<p>Choose at least one variable.</p>'; $('#coefs').innerHTML = ''; $('#price').innerHTML = ''; $('#chart').innerHTML = ''; $('#chartNote').textContent = ''; return; }
    const f = M.fit(use), y = M.predict(f, x);
    $('#stats').innerHTML = `<p class="big">Adjusted R² ${f.adj.toFixed(3)}</p><p>R² ${f.r2.toFixed(3)}. A typical miss is ${usd(f.se)} a year.</p>${use.includes('area') && use.includes('parking') ? '<p><strong>Area and parking overlap.</strong> Their correlation is 0.99, so do not trust either coefficient alone.</p>' : ''}`;
    $('#coefs').innerHTML = `<thead><tr><th scope="col">Variable</th><th scope="col" class="num">Coefficient</th><th scope="col" class="num">p-value</th></tr></thead><tbody><tr><th scope="row">Intercept</th><td class="num">${num(f.intercept)}</td><td class="num"></td></tr>${use.map(v => `<tr><th scope="row">${NAME[v]}</th><td class="num">${num(f.coef[v])}</td><td class="num">${f.p[v] < 0.001 ? 'below 0.001' : f.p[v].toFixed(3)}</td></tr>`).join('')}</tbody>`;
    const off = S.filter(([k]) => !use.includes(k)).map(([, l]) => l.replace(/ \(.*/, '').toLowerCase());
    $('#price').innerHTML = `<p class="big">Predicted rent: ${usd(y)} a year</p><p>A rough 95% range is ${usd(y - 2 * f.se)} to ${usd(y + 2 * f.se)}.${off.length ? ` This model ignores ${off.length > 1 ? `${off.slice(0, -1).join(', ')} and ${off.at(-1)}` : off[0]}.` : ''}</p>`;
    chart(f);
  }
  function chart(f) {
    const svg = $('#chart'), W = svg.clientWidth || 600, H = 320, L = 46, R = 14, T = 18, B = 46, p = v => L + (v - 10) / 80 * (W - L - R), q = v => H - B - (v - 10) / 80 * (H - T - B); let o = '';
    for (let v = 10; v <= 90; v += 20) o += `<line x1="${L}" x2="${W - R}" y1="${q(v)}" y2="${q(v)}" stroke="currentColor" opacity=".15"/><text x="${L - 6}" y="${q(v) + 5}" text-anchor="end">${v}</text><text x="${p(v)}" y="${H - 26}" text-anchor="middle">${v}</text>`;
    o += `<line x1="${p(10)}" y1="${q(10)}" x2="${p(90)}" y2="${q(90)}" stroke="currentColor" stroke-width="2" stroke-dasharray="7 5"/>`;
    M.LEASES.forEach((l, i) => { const old = l.id === 19; o += `<circle cx="${p(f.hat[i])}" cy="${q(l.rent)}" r="${old ? 7 : 5}" style="fill:${old ? 'var(--bg);stroke:var(--action);stroke-width:3' : 'var(--action)'}"/>`; });
    o += `<text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle">Predicted rent ($K)</text><text x="${L}" y="${T - 5}">Actual rent ($K)</text>`;
    svg.style.height = `${H}px`; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = o;
    const m = M.LEASES[18].rent - f.hat[18];
    $('#chartNote').textContent = `Each dot is one lease. A perfect model would put every dot on the dashed line. The open circle is Lease 19, which is ${usd(Math.abs(m))} ${m < 0 ? 'below' : 'above'} its prediction.`;
  }
  window.addEventListener('resize', () => { if (!$('#explore').hidden) update(); });
})();
