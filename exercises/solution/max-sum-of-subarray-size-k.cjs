function maxSumSubarrayK(nums, k) {
  if (nums.length < k) return 0;
  let s = 0;
  for (let i = 0; i < k; i++) s += nums[i];
  let best = s;
  for (let i = k; i < nums.length; i++) {
    s += nums[i] - nums[i - k];
    best = Math.max(best, s);
  }
  return best;
}

module.exports = { maxSumSubarrayK };
