/* Week 9 Project Schedule Lab page. Uses W9Model. Nothing is stored or sent. */
(() => {
  'use strict';
  const M = window.W9Model, A = M.ACTS, $ = q => document.querySelector(q), wk = n => `${n} ${n === 1 ? 'week' : 'weeks'}`, k = n => `$${n}K`;
  const list = a => (a.length < 2 ? a.join('') : a.length === 2 ? a.join(' and ') : `${a.slice(0, -1).join(', ')}, and ${a[a.length - 1]}`);
  let cut = {};
  $('#cuts').innerHTML = A.filter(a => a.max).map(a => `<label for="cut-${a.id}">${a.id} ${a.name}<select id="cut-${a.id}" data-cut="${a.id}">${Array.from({ length: a.max + 1 }, (_, i) => `<option value="${i}">${i ? `Save ${wk(i)} for ${k(i * a.rate)}` : 'No change'}</option>`).join('')}</select></label>`).join('');
  document.querySelectorAll('[data-cut]').forEach(e => e.addEventListener('change', () => { cut[e.dataset.cut] = Number(e.value); update(); }));
  $('#reset').addEventListener('click', () => { cut = {}; document.querySelectorAll('[data-cut]').forEach(e => { e.value = '0'; }); update(); });
  document.querySelectorAll('[data-guess]').forEach(b => b.addEventListener('click', () => {
    b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#predict-out').innerHTML = `<p><strong>${b.dataset.guess === 'none' ? 'Right.' : 'Not quite.'}</strong> The fixtures already have 4 weeks of slack. They would arrive sooner and then wait. The project still takes 16 weeks, and $2K is gone.</p>`;
    $('#explore').hidden = false; update();
  }));
  function update() {
    const r = M.schedule(cut), best = M.cheapest(14), over = r.end - 14;
    const waste = A.filter(a => cut[a.id] && M.schedule({ ...cut, [a.id]: cut[a.id] - 1 }).end === r.end).map(a => a.id);
    const t = over > 0 ? `You still need to save ${wk(over)}.${waste.length ? ` A week you bought on ${list(waste)} is not helping.` : ''}` : r.end < 14 ? `This beats the 14-week target. ${wk(14 - r.end)} may be more than the tenant needs.` : r.cost === best.cost ? 'You reached 14 weeks for the lowest possible cost.' : `You reached 14 weeks. A cheaper way exists.${waste.length ? ` A week you bought on ${list(waste)} is not helping.` : ''}`;
    $('#verdict').innerHTML = `<p class="big">${wk(r.end)}, for ${k(r.cost)}</p><p>${t}</p><p>No slack: ${list(r.critical)}.</p>`;
    $('#acts').innerHTML = `<thead><tr><th scope="col">Activity</th><th scope="col">Weeks</th><th scope="col">Earliest start</th><th scope="col">Earliest finish</th><th scope="col">Latest start</th><th scope="col">Slack</th></tr></thead><tbody>${A.map(a => { const q = r.acts[a.id]; return `<tr class="${q.slack ? '' : 'best'}"><th scope="row">${a.id} ${a.name}${q.slack ? '' : ' (critical)'}</th><td class="num">${q.t}</td><td class="num">${q.es}</td><td class="num">${q.ef}</td><td class="num">${q.ls}</td><td class="num">${q.slack}</td></tr>`; }).join('')}</tbody>`;
    draw(r);
  }
  function draw(r) {
    const svg = $('#chart'), W = svg.clientWidth || 600, row = 32, L = 34, R = 14, T = 12, H = T + A.length * row + 46, x = v => L + v / 16 * (W - L - R);
    let o = ''; for (let v = 0; v <= 16; v += 2) o += `<line x1="${x(v)}" x2="${x(v)}" y1="${T}" y2="${H - 42}" stroke="currentColor" opacity=".12"/><text x="${x(v)}" y="${H - 26}" text-anchor="middle">${v}</text>`;
    A.forEach((a, i) => {
      const q = r.acts[a.id], y = T + i * row + 5;
      o += `<text x="${L - 10}" y="${y + 16}" text-anchor="end">${a.id}</text>`;
      if (q.slack) o += `<rect x="${x(q.ef)}" y="${y + 1}" width="${x(q.lf) - x(q.ef)}" height="20" fill="none" stroke="currentColor" stroke-dasharray="4 4" opacity=".6"/>`;
      o += `<rect x="${x(q.es)}" y="${y}" width="${Math.max(2, x(q.ef) - x(q.es) - 2)}" height="22" rx="3" style="${q.slack ? 'fill:var(--bg);stroke:var(--action)' : 'fill:var(--action);stroke:var(--action)'}" stroke-width="2"/>`;
    });
    o += `<line x1="${x(14)}" x2="${x(14)}" y1="${T}" y2="${H - 42}" stroke="currentColor" stroke-width="2" stroke-dasharray="7 5"/><text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle">Weeks from the start</text>`;
    svg.style.height = `${H}px`; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = o;
    $('#chartNote').textContent = 'Solid bars are critical. Outlined bars have slack, and the dashed box shows how much. The dashed line is the 14-week target.';
  }
  window.addEventListener('resize', () => { if (!$('#explore').hidden) update(); });
})();
