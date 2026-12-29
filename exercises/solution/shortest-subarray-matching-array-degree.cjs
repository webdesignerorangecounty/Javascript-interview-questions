function findShortestSubArray(nums) {
  const cnt = new Map(),
    first = new Map();
  let deg = 0,
    best = 0;
  nums.forEach((n, i) => {
    if (!first.has(n)) first.set(n, i);
    const c = (cnt.get(n) || 0) + 1;
    cnt.set(n, c);
    if (c > deg) {
      deg = c;
      best = i - first.get(n) + 1;
    } else if (c === deg) best = Math.min(best, i - first.get(n) + 1);
  });
  return best;
}

module.exports = { findShortestSubArray };
