/* Week 6 Portfolio Lab page. Uses W6Model. Nothing is stored or sent. */
(() => {
  'use strict';
  const M = window.W6Model, I = M.ITEMS, $ = q => document.querySelector(q), k = n => `$${Math.round(n).toLocaleString('en-US')}K`;
  const names = s => { const a = [...s].sort().map(i => I[i].id); return !a.length ? 'None' : a.length === 1 ? a[0] : a.length === 2 ? a.join(' and ') : `${a.slice(0, -1).join(', ')}, and ${a[a.length - 1]}`; };
  let budget = 1900;
  $('#picks').innerHTML = I.map((p, i) => `<p style="margin:0"><label class="check"><input type="checkbox" data-pick="${i}"> ${p.id} ${p.name}: costs ${k(p.cost)}, adds ${k(p.value)}</label></p>`).join('');
  document.querySelectorAll('[data-guess]').forEach(b => b.addEventListener('click', () => {
    b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#predict-out').innerHTML = `<p><strong>${b.dataset.guess === 'no' ? 'Right.' : 'Not quite.'}</strong> F3 and F1 cost $1,670K and add $705K. The $230K left over cannot buy anything else. Another set does better.</p>`;
    $('#explore').hidden = false; mine();
  }));
  function mine() {
    const s = [...document.querySelectorAll('[data-pick]')].filter(c => c.checked).map(c => Number(c.dataset.pick)), c = M.sum(s, 'cost'), v = M.sum(s, 'value');
    let t = 'Pick at least one package.', head = 'Nothing selected';
    if (s.length) {
      head = `${names(s)}: ${k(v)} in NPV`;
      t = c > 1900 ? `This set costs ${k(c)}, which is ${k(c - 1900)} over budget.` : !M.meets(s, 1900, true) ? `This set costs ${k(c)}, but it has no port-readiness package.` : v === 750 ? `This set costs ${k(c)}. It is the best possible set.` : v > 705 ? `This set costs ${k(c)} and beats $705K. A better one exists.` : `This set costs ${k(c)} and leaves ${k(1900 - c)} unspent. Keep trying.`;
    }
    $('#mine').innerHTML = `<p class="big">${head}</p><p>${t}</p>`;
  }
  $('#picks').addEventListener('change', mine);
  $('#sliders').innerHTML = '<label for="budget">Budget<output id="budget-out" for="budget"></output><input type="range" id="budget" min="1000" max="2600" step="50" value="1900"></label>';
  $('#budget').addEventListener('input', e => { budget = Number(e.target.value); update(); });
  $('#rule').addEventListener('change', update);
  $('#show').addEventListener('click', () => { $('#answer').hidden = false; update(); });
  function update() {
    $('#budget-out').textContent = k(budget); $('#budget').setAttribute('aria-valuetext', k(budget));
    const rule = $('#rule').checked, b = M.best(budget, rule), g = M.greedy(budget), r = M.relaxed(budget), gOk = !rule || g.set.some(i => I[i].port);
    const frac = r.x.map((v, i) => [v, i]).filter(([v]) => v > 1e-6).map(([v, i]) => (v > 0.9999 ? I[i].id : `${Math.round(v * 100)}% of ${I[i].id}`)).join(', ');
    $('#methods').innerHTML = `<thead><tr><th scope="col">Method</th><th scope="col">Buys</th><th scope="col">Cost</th><th scope="col">NPV</th><th scope="col">Can you do it?</th></tr></thead><tbody><tr class="best"><th scope="row">Check every whole set</th><td>${names(b.set)}</td><td class="num">${k(b.cost)}</td><td class="num">${k(b.value)}</td><td>Yes, and it is the best</td></tr><tr><th scope="row">Buy down the ranked list</th><td>${names(g.set)}</td><td class="num">${k(g.cost)}</td><td class="num">${k(g.value)}</td><td>${!gOk ? 'No, it breaks the port rule' : g.value === b.value ? 'Yes, and it ties the best here' : `Yes, but it gives up ${k(b.value - g.value)}`}</td></tr><tr><th scope="row">Allow fractions</th><td>${frac}</td><td class="num">${k(budget)}</td><td class="num">${k(r.value)}</td><td>${/%/.test(frac) ? 'No, you cannot buy part of a package' : 'Yes'}</td></tr></tbody>`;
    draw(rule);
  }
  function draw(rule) {
    const svg = $('#chart'), W = svg.clientWidth || 600, H = 300, L = 62, R = 18, T = 16, B = 46, a = 1000, z = 2600;
    const x = v => L + (v - a) / (z - a) * (W - L - R), y = v => H - B - v / 1100 * (H - T - B);
    let o = ''; for (let v = 0; v <= 1000; v += 250) o += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity=".12"/><text x="${L - 7}" y="${y(v) + 4}" text-anchor="end">${k(v)}</text>`;
    for (let v = a; v <= z; v += 400) o += `<text x="${x(v)}" y="${H - 26}" text-anchor="middle">${k(v)}</text>`;
    let d = '', prev = null; for (let v = a; v <= z; v += 10) { const q = M.best(v, rule).value; d += prev === null ? `M${x(v)},${y(q)}` : q === prev ? `H${x(v)}` : `H${x(v)}V${y(q)}`; prev = q; }
    o += `<path d="${d}" fill="none" style="stroke:var(--action)" stroke-width="4"/><circle cx="${x(budget)}" cy="${y(M.best(budget, rule).value)}" r="8" style="fill:var(--accent);stroke:var(--text)" stroke-width="2"/><text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle">Budget</text>`;
    svg.style.height = `${H}px`; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = o;
    $('#chartNote').textContent = 'The dot is the current budget. The line moves in steps, because each step needs enough money for a different whole set.';
  }
  window.addEventListener('resize', () => { if (!$('#answer').hidden) update(); });
})();
