function findLHS(nums) {
  const m = new Map();
  for (const x of nums) m.set(x, (m.get(x) || 0) + 1);
  let best = 0;
  for (const [k, v] of m) if (m.has(k + 1)) best = Math.max(best, v + m.get(k + 1));
  return best;
}

module.exports = { findLHS };
