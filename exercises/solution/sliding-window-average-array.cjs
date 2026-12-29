function movingAvg(nums, k) {
  if (k <= 0 || k > nums.length) return [];
  let win = 0;
  const out = [];
  for (let i = 0; i < nums.length; i++) {
    win += nums[i];
    if (i >= k) win -= nums[i - k];
    if (i >= k - 1) out.push(Number((win / k).toFixed(2)));
  }
  return out;
}

module.exports = { movingAvg };
