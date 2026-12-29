function minSubArrayLen(target, nums) {
  let l = 0,
    sum = 0,
    best = Infinity;
  for (let r = 0; r < nums.length; r++) {
    sum += nums[r];
    while (sum >= target) {
      best = Math.min(best, r - l + 1);
      sum -= nums[l++];
    }
  }
  return best === Infinity ? 0 : best;
}

module.exports = { minSubArrayLen };
