function minCostClimbingStairs(cost) {
  let a = 0,
    b = 0;
  for (let i = 2; i <= cost.length; i++) {
    const c = Math.min(b + cost[i - 1], a + cost[i - 2]);
    a = b;
    b = c;
  }
  return b;
}

module.exports = { minCostClimbingStairs };
