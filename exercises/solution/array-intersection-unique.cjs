function intersection(a, b) {
  const setB = new Set(b);
  const out = [];
  const seen = new Set();
  for (const x of a)
    if (setB.has(x) && !seen.has(x)) {
      seen.add(x);
      out.push(x);
    }
  return out;
}

module.exports = { intersection };
