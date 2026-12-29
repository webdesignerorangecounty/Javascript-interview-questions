function countPairsLess(nums, target) {
  const s = [...nums].sort((a, b) => a - b);
  let l = 0,
    r = s.length - 1,
    c = 0;
  while (l < r) {
    if (s[l] + s[r] < target) {
      c += r - l;
      l++;
    } else r--;
  }
  return c;
}

module.exports = { countPairsLess };
