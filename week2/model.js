/* Week 2 lab model: test a weekly route plan against Cowford's limits. */
(function (root) {
  'use strict';
  const LP = { margin: [420, 560], hours: [3, 5], cargo: [180, 120], hoursMax: 90, cargoMax: 3600, minR: 8 };
  function test(R, C, contract) {
    const hours = LP.hours[0] * R + LP.hours[1] * C, cargo = LP.cargo[0] * R + LP.cargo[1] * C;
    const broken = [];
    if (hours > LP.hoursMax) broken.push('driver-hours');
    if (cargo > LP.cargoMax) broken.push('cargo space');
    if (contract && R < LP.minR) broken.push('the residential contract');
    return { hours, cargo, earns: LP.margin[0] * R + LP.margin[1] * C, hoursSlack: LP.hoursMax - hours, cargoSlack: LP.cargoMax - cargo, broken, feasible: broken.length === 0 };
  }
  const api = { LP, test };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.W2Model = api;
})(this);
