/* Week 4 Solver Setup Lab page. Uses LPModel. Nothing is stored or sent. */
(() => {
  'use strict';
  const M = window.LPModel, PS = M.PS, $ = q => document.querySelector(q);
  const num = (n, d = 1) => (Math.abs(n) < 0.005 ? 0 : n).toLocaleString('en-US', { maximumFractionDigits: d }), usd = n => `$${num(n, 0)}`;
  const s = { hours: PS.hours, budget: PS.budget };
  const F = [['hours', 'Staff hours available', 2900, 3300, 10, n => num(n)], ['budget', 'Weekly budget', 88000, 98000, 100, usd]];
  $('#sliders').innerHTML = F.map(([k, l, a, b, st]) => `<label for="${k}">${l}<output id="${k}-out" for="${k}"></output><input type="range" id="${k}" min="${a}" max="${b}" step="${st}"></label>`).join('');
  F.forEach(([k]) => $(`#${k}`).addEventListener('input', e => { s[k] = Number(e.target.value); update(); }));
  $('#reset').addEventListener('click', () => { s.hours = PS.hours; s.budget = PS.budget; update(); });
  document.querySelectorAll('[data-guess]').forEach(b => b.addEventListener('click', () => {
    b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#predict-out').innerHTML = '<p>Prediction noted. Set up the model below to find out.</p>'; $('#explore').hidden = false; $('#predict-out').dataset.guess = b.dataset.guess;
  }));
  const say = (big, text) => { $('#solve-out').innerHTML = `<p class="big">${big}</p><p>${text}</p>`; };
  $('#solve').addEventListener('click', () => {
    const v = Object.fromEntries(['objective', 'sense', 'cells', 'hoursSign', 'budgetSign', 'minSign'].map(k => [k, $(`#${k}`).value]));
    $('#report').hidden = true;
    if (Object.values(v).some(x => !x)) return say('Not ready yet', 'Make all six choices first.');
    if (v.objective === 'var') return say('Check Set Objective', 'C5 is a decision cell, not a formula. Solver would only make Analyst hours as large or small as it can. The objective must be the formula you care about.');
    if (v.objective === 'cost') return say('Check Set Objective', v.sense === 'max' ? 'This looks for the plan that costs the most. The goal is the most revenue.' : 'This looks for the cheapest plan. It would run only the contract minimums. The goal is the most revenue.');
    if (v.cells === 'rates') return say('Check the changing cells', 'The billing rates are facts, not decisions. Solver would change your prices instead of your plan. Choose the cells that hold the hours.');
    const r = M.staff({ sense: v.sense, hoursSign: v.hoursSign, budgetSign: v.budgetSign, minSign: v.minSign });
    if (!r.feasible) return say('Solver could not find a feasible solution', 'With these signs, no plan meets every rule. "Available" means at most, so total hours need ≤.');
    const wrong = [];
    if (v.sense === 'min') wrong.push('Min looks for the least revenue, so the plan stays as small as the rules allow.');
    if (v.hoursSign === '>=') wrong.push('Total hours need ≤, because 3,200 is the most available.');
    if (v.budgetSign === '>=') wrong.push(`Total cost needs ≤. This plan spends ${usd(r.budgetUsed)}, and the budget is $93,300.`);
    if (v.minSign === '<=') wrong.push('A minimum needs ≥. With ≤, the contract minimums act as maximums.');
    if (wrong.length) return say(`Solver found a solution: ${usd(r.value)}`, `It is the best answer to the wrong model. ${wrong.join(' ')}`);
    const g = $('#predict-out').dataset.guess;
    say(`Solver found a solution: ${usd(r.value)} a week`, `Your setup is correct. ${g === 'budget' ? 'Your prediction was right.' : 'Your prediction was different.'} The budget is used up, and 50 staff hours are left over.`);
    $('#report').hidden = false; s.hours = PS.hours; s.budget = PS.budget; update();
  });
  function update() {
    F.forEach(([k, , , , , f]) => { $(`#${k}`).value = s[k]; $(`#${k}-out`).textContent = f(s[k]); $(`#${k}`).setAttribute('aria-valuetext', f(s[k])); });
    const r = M.staff(s), hs = s.hours - r.hoursUsed, bs = s.budget - r.budgetUsed, hb = Math.abs(hs) < 0.01, bb = Math.abs(bs) < 0.01;
    $('#vars').innerHTML = `<thead><tr><th scope="col">Decision</th><th scope="col">Hours</th><th scope="col">Contract minimum</th></tr></thead><tbody>${PS.names.map((n, i) => `<tr><th scope="row">${n}</th><td class="num">${num(r.x[i])}</td><td class="num">${num(PS.min[i])}</td></tr>`).join('')}</tbody>`;
    const row = (n, used, lim, slack, bind, f) => `<tr><th scope="row">${n}</th><td class="num">${f(used)}</td><td class="num">${f(lim)}</td><td>${bind ? 'Binding' : 'Not binding'}</td><td class="num">${f(slack)}</td></tr>`;
    $('#cons').innerHTML = `<thead><tr><th scope="col">Limit</th><th scope="col">Used</th><th scope="col">Available</th><th scope="col">Status</th><th scope="col">Slack</th></tr></thead><tbody>${row('Staff hours', r.hoursUsed, s.hours, hs, hb, num)}${row('Budget', r.budgetUsed, s.budget, bs, bb, usd)}</tbody>`;
    const d = r.value - 180000;
    $('#verdict').innerHTML = `<p class="big">Best plan: ${usd(r.value)} a week</p><p>${hb && bb ? 'Both limits are used up.' : bb ? `The budget is used up. ${num(hs)} staff hours are left over.` : `Staff hours are used up. ${usd(bs)} of the budget is left over.`}${Math.abs(d) > 0.5 ? ` That is ${usd(Math.abs(d))} ${d > 0 ? 'more' : 'less'} than the plan at the stated limits.` : ''}</p>${r.winners.length > 1 ? `<p>Other plans tie. For example, ${num(r.winners.find(w => w[2] > 300.5)[2])} Coordinator hours and ${num(r.winners.find(w => w[2] > 300.5)[3])} Support hours, with Analysts at 600, earn the same.</p>` : ''}`;
  }
})();
