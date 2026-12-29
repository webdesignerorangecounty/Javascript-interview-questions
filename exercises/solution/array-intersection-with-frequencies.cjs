function intersectMultiset(a, b) {
  const m = new Map(),
    out = [];
  for (const x of a) m.set(x, (m.get(x) || 0) + 1);
  for (const y of b)
    if (m.get(y) > 0) {
      out.push(y);
      m.set(y, m.get(y) - 1);
    }
  return out;
}

module.exports = { intersectMultiset };
