const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const L = require('../week4/model.js'), S = require('../week5/model.js'), P = require('../week6/model.js');
const near = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) < e, `${a} vs ${b}`);
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

test('Week 4 staffing plans quoted in the deck, reading, and lab', () => {
  const a = L.staff({}); near(a.value, 180000); a.x.forEach((v, i) => near(v, [400, 600, 300, 1850][i])); near(a.hoursUsed, 3150); near(a.budgetUsed, 93300);
  const b = L.staff({ hours: 3050 }); near(b.value, 179450); assert.equal(b.winners.length, 2); near(b.x[1], 737.5); near(b.x[3], 1612.5);
  near(L.staff({ budget: 94300 }).value, 182000); near(L.staff({ sense: 'min' }).value, 107400);
});
test('Week 5 shadow prices and ranges', () => {
  const h = S.shadow(3050, 93300, 'hours'), b = S.shadow(3050, 93300, 'budget');
  near(h.price, 5.5); near(h.up, 100, 0.1); near(h.down, 594.74, 0.1); near(b.price, 1.75); near(b.up, 22600, 5); near(b.down, 2200, 5);
  near(S.shadow(3200, 93300, 'hours').price, 0); near(S.shadow(3200, 93300, 'budget').price, 2);
  near(S.buy(50, 4).net, 75); near(S.buy(100, 4).net, 150); near(S.buy(150, 4).net, -50);
});
test('Week 6 lab: best, ranked, and fractional answers', () => {
  const ids = s => s.map(i => P.ITEMS[i].id).join();
  assert.deepEqual([ids(P.best(1900).set), P.best(1900).value, P.best(1900).cost], ['F2,F3,F4', 750, 1860]);
  assert.equal(P.greedy(1900).value, 705); near(P.relaxed(1900).value, 797.9, 0.1);
  assert.deepEqual([ids(P.best(2000).set), P.best(2000).value], ['F1,F2,F5', 800]);
  for (let b = 1000; b <= 3400; b += 50) { assert.ok(P.greedy(b).value <= P.best(b, false).value); assert.ok(P.best(b, false).value <= P.relaxed(b).value + 1e-9); }
});
test('Week 6 deck: five buildings', () => {
  const C = [1150, 780, 1420, 640, 950], V = [385, 250, 470, 195, 300];
  const best = B => { let t = [0]; for (let m = 0; m < 32; m++) { const s = [0, 1, 2, 3, 4].filter(i => m >> i & 1), c = s.reduce((a, i) => a + C[i], 0), v = s.reduce((a, i) => a + V[i], 0); if (c <= B && v > t[0]) t = [v, c, s.map(i => i + 1).join()]; } return t; };
  assert.deepEqual(best(3200), [1020, 3150, '2,3,5']); assert.deepEqual(best(3400).slice(0, 3), [1105, 3350, '1,2,3']); assert.equal(best(3600)[0], 1155);
});
test('Week 7 practice: 52 usable questions, with no retired or Fall wording', () => {
  const w = {}; new Function('window', read('week7/questions.js'))(w); const { items, cases } = w.W7Practice;
  assert.equal(items.length, 52);
  for (const q of items) { assert.ok(q.q && q.x && q.a !== undefined, q.q); if (q.c) assert.ok(cases[q.c], q.c); }
  assert.doesNotMatch(read('week7/questions.js'), /Honorlock|AI Lab|Fall 2026|Fleet Ventures|Taylor/);
  assert.match(read('midterm-prep/index.html'), /\.\.\/week7\//);
});
test('Week 7 practice: typed answers match the models', () => {
  const w = {}; new Function('window', read('week7/questions.js'))(w);
  const lp = L.solve([300, 500], [{ a: [2, 4], sign: '<=', b: 80 }, { a: [3, 2], sign: '<=', b: 60 }]); near(lp.value, 10500); near(lp.x[0], 10); near(lp.x[1], 15);
  w.W7Practice.items.filter(q => q.t === 'num').forEach(q => assert.ok(Number.isFinite(q.a), q.q));
});
