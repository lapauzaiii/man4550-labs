const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const N = require('../week8/model.js'), P = require('../week9/model.js'), D = require('../week10/model.js');
const near = (a, b, e = 0.005) => assert.ok(Math.abs(a - b) < e, `${a} vs ${b}`);
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

test('Week 8 network: best plan, dispatcher plan, and cross-dock', () => {
  const b = N.solve(); assert.equal(b.cost, 4410); assert.deepEqual(b.x, [[220, 80, 0, 0], [0, 230, 150, 0], [0, 0, 120, 180]]); assert.deepEqual(b.idle, [120, 0, 0]);
  assert.equal(N.cheapestFirst(), 4650); assert.equal(N.solve({ space: 150 }).cost, 4100);
  const up = (i, k) => 4410 - N.solve({ supply: N.NET.supply.map((v, j) => v + (i === j ? k : 0)) }).cost;
  assert.deepEqual([up(1, 1), up(1, 80), up(1, 81), up(1, 120), up(2, 1), up(2, 80), up(2, 81), up(0, 50)], [3, 240, 241, 280, 2, 160, 160, 0]);
  const c = N.NET.cost.map(r => [...r]); assert.equal(c[2][1], 8);
});
test('Week 8 lab: best lease at each rent', () => {
  const best = (rent, d) => { let t = [0, 0]; for (let s = 0; s <= 250; s += 10) { const n = N.lease(s, rent, d).net; if (n > t[1]) t = [s, n]; } return t; };
  assert.deepEqual(best(1.5), [80, 120]); assert.deepEqual(best(0.5), [200, 260]); assert.deepEqual(best(1.5, [220, 350, 270, 180]), [120, 180]);
});
test('Week 9 lab: critical path and cheapest ways to finish sooner', () => {
  const r = P.schedule(); assert.equal(r.end, 16); assert.equal(r.critical.join(''), 'ABCFGH'); assert.equal(r.acts.E.slack, 4); assert.equal(r.acts.D.slack, 1);
  assert.equal(P.schedule({ C: 2 }).end, 15); assert.equal(P.schedule({ E: 2 }).end, 16);
  assert.deepEqual([15, 14, 13].map(t => P.cheapest(t).cost), [3, 7, 11]);
});
test('Week 9 and 10 warehouse figures quoted in the decks', () => {
  const p = D.pert(); near(p.mean, 56 / 3); near(p.sd, 1.2247); assert.equal([...p.critical].sort().join(''), 'ABCGHI');
  [[18, 0.293], [19, 0.607], [20, 0.862], [21, 0.972]].forEach(([w, c]) => near(p.chance(w), c, 0.001));
  assert.ok(p.chance(20.2) < 0.9 && p.chance(20.3) >= 0.9);
  const q = D.pert(6); near(q.mean, 18.333); near(q.sd, 1.0274); near(q.chance(20), 0.948, 0.001);
});
test('Week 10 simulation: repeatable, and lower than the formula', () => {
  const s = D.simulate(); assert.equal(s.ends.length, 5000); near(s.chance(20), 0.83, 0.005); assert.ok(s.viaD > 0.2 && s.viaD < 0.25); assert.equal(D.simulate().chance(20), s.chance(20));
});
test('Weeks 8 to 10 pages have no retired or Fall wording, and old addresses still work', () => {
  for (const w of ['08', '09', '10']) assert.doesNotMatch(read(`content/w${w}.md`), /Honorlock|AI Lab|Fall 2026|November|Bakery/);
  assert.match(read('week10/lesson/index.html'), /weeks\/w10\//);
});
test('Practice setups in the content reach the week pages', () => {
  for (const f of fs.readdirSync(path.join(__dirname, '../content')).filter(x => /^w\d\d\.md$/.test(x))) {
    const after = read(`content/${f}`).split(/^### Practice.*$/m)[1]; if (!after) continue;
    const setup = after.split(/^\*\*Q1\.\*\*/m)[0].trim(); if (!setup) continue;
    assert.match(read(`weeks/${f.slice(0, 3)}/index.html`), /class="practice-setup"/, f);
  }
});
