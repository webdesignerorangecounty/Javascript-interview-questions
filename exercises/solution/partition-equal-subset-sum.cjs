function canPartition(nums) {
  const sum = nums.reduce((a, b) => a + b, 0);
  if (sum % 2) return false;
  const t = sum / 2,
    dp = new Set([0]);
  for (const n of nums) for (const v of [...dp]) if (v + n <= t) dp.add(v + n);
  return dp.has(t);
}

module.exports = { canPartition };
