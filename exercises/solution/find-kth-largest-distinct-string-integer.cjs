function maxMinFreqDiff(nums) {
  if (!nums.length) return 0;
  const m = new Map();
  for (const n of nums) m.set(n, (m.get(n) || 0) + 1);
  const vals = [...m.values()];
  return Math.max(...vals) - Math.min(...vals);
}

module.exports = { maxMinFreqDiff };
