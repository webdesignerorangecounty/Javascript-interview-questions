function shufflePairs(nums, n) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(nums[i], nums[i + n]);
  return out;
}

module.exports = { shufflePairs };
