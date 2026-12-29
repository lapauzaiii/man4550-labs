const test = require('node:test'), assert = require('node:assert/strict');
const W2 = require('../week2/model.js'), W3 = require('../week3/model.js');
const near = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) < e, `${a} vs ${b}`);
const at = o => W3.solve({ ...W3.BASE, ...o });

test('Week 2 plans quoted in the lab and deck', () => {
  assert.deepEqual([W2.test(10, 10).hours, W2.test(10, 10).cargo, W2.test(10, 10).earns], [80, 3000, 9800]);
  assert.deepEqual(W2.test(20, 5).broken, ['cargo space']);
  assert.deepEqual([W2.test(16, 8).hours, W2.test(16, 8).cargo], [88, 3840]);
  assert.deepEqual([W2.test(12, 10).hours, W2.test(12, 10).cargo, W2.test(12, 10).earns, W2.test(12, 10).feasible], [86, 3360, 10640, true]);
  assert.equal(W2.test(0, 18).cargoSlack, 1440); assert.equal(W2.test(0, 18).hoursSlack, 0);
  assert.deepEqual(W2.test(0, 18, true).broken, ['the residential contract']);
  assert.equal(W2.test(15, 7).hours, 80); assert.equal(W2.test(15, 7).cargo, 3540);
});
test('Week 3 corners and best plan', () => {
  const r = at({}); assert.equal(r.corners.length, 4); near(r.best, 11200); near(r.winners[0][0], 40 / 3); near(r.winners[0][1], 10);
  near(r.hoursSlack, 0); near(r.cargoSlack, 0);
});
test('Week 3 lab explanations', () => {
  near(at({ hoursMax: 100 }).best - 11200, 933.33); near(at({ cargoMax: 4200 }).best - 11200, 466.67);
  assert.equal(at({ margin: [840, 560] }).winners.length, 2);
  near(at({ margin: [860, 560] }).winners[0][0], 20); near(at({ margin: [820, 560] }).winners[0][0], 40 / 3);
  near(at({ cargoMax: 5400 }).best, 12600); near(at({ cargoMax: 6000 }).best, 12600); assert.ok(at({ cargoMax: 5340 }).best < 12600);
  near(at({ hoursMax: 91 }).best - 11200, 93.33); near(at({ cargoMax: 3660 }).best - 11200, 46.67);
});
test('Corners stay in order across the slider range', () => {
  for (let h = 60; h <= 120; h += 5) for (let c = 2400; c <= 6000; c += 300) {
    const { corners } = at({ hoursMax: h, cargoMax: c }); assert.ok(corners.length >= 3);
    let area = 0; corners.forEach((p, i) => { const q = corners[(i + 1) % corners.length]; area += p[0] * q[1] - q[0] * p[1]; }); assert.ok(area > 0);
    corners.forEach(p => assert.ok(W3.fits({ ...W3.BASE, hoursMax: h, cargoMax: c }, p)));
  }
});
