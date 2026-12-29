/* Week 2 Route Mix Lab page. Uses W2Model. Nothing is stored or sent. */
(() => {
  'use strict';
  const M = window.W2Model, $ = q => document.querySelector(q);
  const num = n => Math.round(n).toLocaleString('en-US');
  const press = (group, b) => group.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  document.querySelectorAll('.rule-q').forEach(box => box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    press(box, b);
    const out = box.querySelector('.result'); out.hidden = false;
    out.innerHTML = `<p><strong>${b.dataset.ok === '1' ? 'Right.' : 'Not quite.'}</strong> ${b.dataset.say}</p>`;
  }));
  const s = { R: 10, C: 10 };
  $('#sliders').innerHTML = [['R', 'Residential routes (R)', 30], ['C', 'Commercial routes (C)', 20]].map(([k, l, max]) =>
    `<label for="${k}">${l}<output id="${k}-out" for="${k}"></output><input type="range" id="${k}" min="0" max="${max}" step="1" value="${s[k]}"></label>`).join('');
  let best = null;
  document.querySelectorAll('[data-guess]').forEach(b => b.addEventListener('click', () => {
    press(b.parentElement, b);
    $('#predict-out').innerHTML = `<p><strong>${b.dataset.guess === 'cargo' ? 'Right.' : 'Not quite.'}</strong> The plan needs 3(16) + 5(8) = 88 driver-hours, which fits. It also needs 180(16) + 120(8) = 3,840 cubic feet, and only 3,600 are available. One broken limit is enough to rule it out.</p>`;
    $('#explore').hidden = false; update();
  }));
  ['R', 'C'].forEach(k => $(`#${k}`).addEventListener('input', e => { s[k] = Number(e.target.value); update(); }));
  $('#contract').addEventListener('change', () => { best = null; update(); });
  const bar = (label, used, max, unit) => `<div class="use-bar"><p><strong>${label}:</strong> ${num(used)} of ${num(max)} ${unit}${used > max ? `, ${num(used - max)} too many` : used === max ? ', all used (binding)' : `, ${num(max - used)} left over (slack)`}</p><div class="track" aria-hidden="true"><span class="${used > max ? 'over' : ''}" style="width:${Math.min(100, used / max * 100)}%"></span></div></div>`;
  function update() {
    ['R', 'C'].forEach(k => { $(`#${k}-out`).textContent = s[k]; });
    const t = M.test(s.R, s.C, $('#contract').checked);
    if (t.feasible && (!best || t.earns > best.earns)) best = { ...s, earns: t.earns };
    $('#verdict').innerHTML = `<p class="big">${t.feasible ? `This plan works. It earns $${num(t.earns)} a week.` : 'This plan does not work.'}</p>${t.feasible ? '' : `<p>It breaks ${t.broken.length > 2 ? `${t.broken[0]}, ${t.broken[1]}, and ${t.broken[2]}` : t.broken.join(' and ')}.</p>`}`;
    $('#bars').innerHTML = bar('Driver-hours', t.hours, M.LP.hoursMax, 'hours') + bar('Cargo space', t.cargo, M.LP.cargoMax, 'cubic feet');
    $('#best').textContent = best ? `Best plan you have tested so far: ${best.R} residential and ${best.C} commercial, earning $${num(best.earns)}.` : 'You have not tested a plan that works yet.';
  }
})();
