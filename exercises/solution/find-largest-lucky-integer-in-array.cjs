function findLucky(arr) {
  const m = new Map();
  for (const x of arr) m.set(x, (m.get(x) || 0) + 1);
  let best = -1;
  for (const [k, v] of m) if (k === v) best = Math.max(best, k);
  return best;
}

module.exports = { findLucky };
