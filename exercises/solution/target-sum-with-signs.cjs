function findTargetSumWays(nums, target) {
  let dp = new Map([[0, 1]]);
  for (const n of nums) {
    const next = new Map();
    for (const [s, cnt] of dp) {
      next.set(s + n, (next.get(s + n) || 0) + cnt);
      next.set(s - n, (next.get(s - n) || 0) + cnt);
    }
    dp = next;
  }
  return dp.get(target) || 0;
}

module.exports = { findTargetSumWays };
