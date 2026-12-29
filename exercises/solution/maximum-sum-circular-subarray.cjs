function maxSubarraySumCircular(nums) {
  let tot = 0,
    curMax = 0,
    maxS = -Infinity,
    curMin = 0,
    minS = Infinity;
  for (const n of nums) {
    curMax = Math.max(curMax + n, n);
    maxS = Math.max(maxS, curMax);
    curMin = Math.min(curMin + n, n);
    minS = Math.min(minS, curMin);
    tot += n;
  }
  return maxS > 0 ? Math.max(maxS, tot - minS) : maxS;
}

module.exports = { maxSubarraySumCircular };
