function maxProductDifference(nums) {
  const s = [...nums].sort((a, b) => a - b),
    n = s.length;
  return s[n - 1] * s[n - 2] - s[0] * s[1];
}

module.exports = { maxProductDifference };
