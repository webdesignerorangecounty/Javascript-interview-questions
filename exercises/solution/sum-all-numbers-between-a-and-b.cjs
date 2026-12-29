function sumBetween(a, b) {
  const lo = Math.min(a, b),
    hi = Math.max(a, b);
  return ((hi - lo + 1) * (lo + hi)) / 2;
}

module.exports = { sumBetween };
