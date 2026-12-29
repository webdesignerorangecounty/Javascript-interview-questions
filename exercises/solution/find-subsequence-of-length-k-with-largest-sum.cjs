function maxSubsequenceK(nums, k) {
  return nums
    .map((v, i) => [v, i])
    .sort((a, b) => b[0] - a[0])
    .slice(0, k)
    .sort((a, b) => a[1] - b[1])
    .map((x) => x[0]);
}

module.exports = { maxSubsequenceK };
