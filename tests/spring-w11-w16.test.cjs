const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const R = require('../week11/model.js'), M = require('../week12/model.js'), D = require('../week13/model.js'), B = require('../week14/model.js');
const near = (a, b, e = 0.005) => assert.ok(Math.abs(a - b) < e, `${a} vs ${b}`);
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

test('Week 11 line and forecast match the reading', () => {
  const b = R.best(), s = R.score(b); near(b.a, 8.4); near(b.b, 22.5); near(s.typical, 8.624); near(s.r2, 0.78); assert.equal(s.worst.id, 19); near(s.worst.r, -16.49);
  near(R.predict(2).y, 53.4); near(R.predict(2.2).low, 40.66); assert.ok(R.predict(6).outside && !R.predict(3).outside);
});
test('Week 12 models match the reading', () => {
  assert.deepEqual(M.LEASES.map(l => [l.area, l.rent]), R.LEASES.map(l => [l.x, l.y]));
  const b = M.fit(['area', 'age', 'prime']), c = M.fit(M.VARS);
  near(b.intercept, 21.47); near(b.coef.area, 18.36); near(b.coef.age, -0.54); near(b.coef.prime, 8.46); near(b.r2, 0.906, 0.001); near(b.adj, 0.888, 0.001); near(b.se, 5.99); near(b.p.age, 0.0125, 0.0005);
  near(c.coef.area, 2.81); near(c.p.area, 0.87); near(c.adj, 0.887, 0.001); assert.ok(c.r2 > b.r2 && c.adj < b.adj); near(M.fit(['prime']).coef.prime, 20.57);
});
test('Week 13 expected values, information, and late risk', () => {
  const r = D.solve(); [354.5, 361.5, 178.5].forEach((v, i) => near(r.emv[i], v)); near(r.perfect, 553.5); near(r.evpi, 192); near(D.solve(0.3, 0.25, 0.862).emv[0], 213.74);
  assert.equal(D.solve(0.31).best, 1); assert.equal(D.solve(0.32).best, 0); assert.equal(D.solve(0.59, 0.25, 0.86).best, 1); assert.equal(D.solve(0.6, 0.25, 0.86).best, 0); assert.equal(D.solve(0.3, 0.64).best, 1); assert.equal(D.solve(0.3, 0.65).best, 2);
});
test('Week 14 best sets and the point where the answer flips', () => {
  assert.equal(B.best(2400, 1).value, 785); near(B.best(2400, 0.862).value, 644.24); assert.equal(B.best(2400, 0.82).ids, 'LP'); assert.equal(B.best(2400, 0.81).ids, 'PS');
  assert.equal(B.best(2450, 1).npv, 1025); assert.equal(B.best(1600, 0.86).ids, 'PS'); assert.equal(B.best(1600, 1).ids, 'LS');
});
test('Final practice has 49 complete questions', () => {
  const w = {}; vm.runInNewContext(read('week15/questions.js'), { window: w }); const { items, cases } = w.W7Practice; assert.equal(items.length, 49);
  for (const q of items) { assert.ok(q.q && q.x && q.s); if (q.c) assert.ok(cases[q.c]); if (q.t === 'mcq') assert.ok(q.opts[q.a]); }
});
test('Weeks 11 to 16 have no retired or Fall wording, and old addresses still work', () => {
  for (const w of [11, 12, 13, 14, 15, 16]) assert.doesNotMatch(read(`content/w${w}.md`), /Honorlock|AI Lab|Fall 2026|November 18|vault/i);
  assert.match(read('week13/lesson/index.html'), /weeks\/w13\//); assert.match(read('final-review/index.html'), /weeks\/w15\//);
});
