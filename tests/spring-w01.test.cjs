const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('../week1/model.js');
const BASE = { volume: 5000, price: 1.85, fixedA: 2400, variableA: 0.38, fixedB: 4800, variableB: 0.22 };
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} vs ${b}`);

test('Cowford van: break-even 1,633 and 2,945, crossing at 15,000', () => {
  const r = M.compare(BASE);
  assert.equal(r.a.breakEven, 1633); assert.equal(r.b.breakEven, 2945);
  near(r.cross, 15000); near(r.a.profit, 4950); near(r.b.profit, 3350); assert.equal(r.best, 'A');
});
test('Profit at 2,000, at 6,000, and at the crossing point', () => {
  const at = v => M.compare({ ...BASE, volume: v });
  near(at(2000).a.profit, 540); near(at(2000).b.profit, -1540);
  near(at(6000).a.profit, 6420); near(at(6000).b.profit, 4980);
  near(at(15000).a.profit, 19650); assert.equal(at(15000).best, 'tie'); assert.equal(at(20000).best, 'B');
});
test('Lab challenges: price does not move the crossing; half the extra fixed cost halves it', () => {
  near(M.compare({ ...BASE, price: 1.6 }).cross, 15000);
  near(M.compare({ ...BASE, fixedB: 3600 }).cross, 7500);
  assert.equal(M.compare({ ...BASE, price: 1.75 }).a.breakEven, 1752);
});
test('Edge cases: no margin, no crossing, exact break-even', () => {
  assert.equal(M.option(1, 100, 1, 10).never, true);
  assert.equal(M.crossover({ fixed: 1, variable: 2 }, { fixed: 5, variable: 2 }), null);
  assert.equal(M.option(320, 7200, 80, 45).breakEven, 30);
});
