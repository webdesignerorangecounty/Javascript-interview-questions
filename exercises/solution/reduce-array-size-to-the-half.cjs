function minSetSize(arr) {
  const m = new Map();
  for (const x of arr) m.set(x, (m.get(x) || 0) + 1);
  const freqs = [...m.values()].sort((a, b) => b - a);
  let removed = 0,
    cnt = 0;
  for (const f of freqs) {
    removed += f;
    cnt++;
    if (removed >= arr.length / 2) return cnt;
  }
  return cnt;
}

module.exports = { minSetSize };
