function minimumDifferenceK(nums, k) {
  const s = [...nums].sort((a, b) => a - b);
  let best = Infinity;
  for (let i = 0; i <= s.length - k; i++)
    best = Math.min(best, s[i + k - 1] - s[i]);
  return best === Infinity ? 0 : best;
}

module.exports = { minimumDifferenceK };
