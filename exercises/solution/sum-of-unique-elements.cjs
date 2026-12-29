function sumOfUnique(nums) {
  const m = new Map();
  for (const x of nums) m.set(x, (m.get(x) || 0) + 1);
  let s = 0;
  for (const [k, v] of m) if (v === 1) s += k;
  return s;
}

module.exports = { sumOfUnique };
