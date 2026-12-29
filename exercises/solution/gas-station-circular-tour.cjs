function canCompleteCircuit(gas, cost) {
  let tot = 0,
    cur = 0,
    start = 0;
  for (let i = 0; i < gas.length; i++) {
    const diff = gas[i] - cost[i];
    tot += diff;
    cur += diff;
    if (cur < 0) {
      start = i + 1;
      cur = 0;
    }
  }
  return tot >= 0 ? start : -1;
}

module.exports = { canCompleteCircuit };
