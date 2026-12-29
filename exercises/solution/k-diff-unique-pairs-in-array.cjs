function findPairs(nums, k) {
  if (k < 0) return 0;
  const m = new Map();
  for (const n of nums) m.set(n, (m.get(n) || 0) + 1);
  let cnt = 0;
  for (const [n, v] of m) {
    if (k === 0) {
      if (v > 1) cnt++;
    } else if (m.has(n + k)) cnt++;
  }
  return cnt;
}

module.exports = { findPairs };
