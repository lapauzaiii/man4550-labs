/* Week 7 Midterm Practice page. Uses W7Practice. Nothing is stored or sent. */
(() => {
  'use strict';
  const { cases, items } = window.W7Practice, $ = q => document.querySelector(q);
  const topics = [...new Set(items.map(q => q.s))], done = new Map(); let topic = topics[0];
  const mix = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const order = items.map(q => mix((q.opts || q.defs || []).map((_, i) => i)));
  $('#tabs').innerHTML = topics.map(t => `<button type="button" class="btn ghost" data-topic="${t.replace(/"/g, '&quot;')}">${t}</button>`).join('');
  document.querySelectorAll('[data-topic]').forEach(b => b.addEventListener('click', () => { topic = b.dataset.topic; show(); $('#qh').focus(); }));
  function tally() {
    const mine = items.map((q, i) => i).filter(i => items[i].s === topic), tried = mine.filter(i => done.has(i)), right = tried.filter(i => done.get(i));
    $('#tally').innerHTML = `<p><strong>${topic}:</strong> ${tried.length} of ${mine.length} answered, ${right.length} right on the first try.</p>`;
  }
  function control(q, i) {
    const n = `q${i}`;
    if (q.t === 'num') return `<label for="${n}">Your answer<br><input type="number" step="any" inputmode="decimal" id="${n}"></label>`;
    if (q.t === 'tf') return ['True', 'False'].map(v => `<p style="margin:0"><label class="check"><input type="radio" name="${n}" value="${v === 'True'}"> ${v}</label></p>`).join('');
    if (q.t === 'match') return q.terms.map((t, k) => `<p><label for="${n}-${k}">${t}<select id="${n}-${k}"><option value="">Choose a match</option>${order[i].map(o => `<option value="${o}">${q.defs[o]}</option>`).join('')}</select></label></p>`).join('');
    return order[i].map(o => `<p style="margin:0"><label class="check"><input type="${q.t === 'multi' ? 'checkbox' : 'radio'}" name="${n}" value="${o}"> <span>${q.opts[o]}</span></label></p>`).join('');
  }
  function grade(q, i, box) {
    if (q.t === 'num') { const v = $(`#q${i}`).value; return v === '' ? null : Math.abs(Number(v) - q.a) <= q.tol; }
    if (q.t === 'match') { const v = [...box.querySelectorAll('select')].map(s => s.value); return v.includes('') ? null : v.every((x, k) => Number(x) === q.a[k]); }
    const v = [...box.querySelectorAll('input:checked')].map(x => x.value); if (!v.length) return null;
    if (q.t === 'tf') return (v[0] === 'true') === q.a;
    if (q.t === 'multi') return v.length === q.a.length && v.every(x => q.a.includes(Number(x)));
    return Number(v[0]) === q.a;
  }
  const answer = q => q.t === 'num' ? q.a.toLocaleString('en-US') : q.t === 'tf' ? (q.a ? 'True' : 'False') : q.t === 'multi' ? q.a.map(k => q.opts[k]).join('; ') : q.t === 'match' ? q.terms.map((t, k) => `${t}: ${q.defs[q.a[k]]}`).join('; ') : q.opts[q.a];
  function show() {
    document.querySelectorAll('[data-topic]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.topic === topic)));
    $('#qh').textContent = topic;
    let no = 0, last = null;
    $('#items').innerHTML = items.map((q, i) => {
      if (q.s !== topic) return '';
      const intro = q.c && q.c !== last ? `<div class="result"><p>${cases[q.c]}</p></div>` : ''; last = q.c || last;
      return `${intro}<fieldset class="practice-q" id="f${i}"><legend>${++no}. ${q.q}</legend>${control(q, i)}<p class="actions"><button type="button" class="btn ghost" data-check="${i}">Check<span class="sr-only"> question ${no}</span></button></p><div aria-live="polite" id="o${i}"></div></fieldset>`;
    }).join('');
    document.querySelectorAll('[data-check]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.check), q = items[i], ok = grade(q, i, $(`#f${i}`)), out = $(`#o${i}`);
      if (ok === null) { out.innerHTML = '<p class="predict-feedback">Finish your answer first.</p>'; return; }
      if (!done.has(i)) done.set(i, ok);
      out.innerHTML = `<div class="predict-feedback ${ok ? 'is-right' : 'is-wrong'}"><p><strong>${ok ? 'Right.' : 'Not quite.'}</strong>${ok ? '' : ` The answer is: ${answer(q)}.`}</p><p>${q.x}</p></div>`; tally();
    }));
    tally();
  }
  show();
})();
