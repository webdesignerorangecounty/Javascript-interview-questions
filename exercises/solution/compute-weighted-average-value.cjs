function weightedAvg(items) {
  const tw = items.reduce((s, x) => s + x.w, 0);
  if (!tw) return 0;
  const sum = items.reduce((s, x) => s + x.v * x.w, 0);
  return Number((sum / tw).toFixed(2));
}

module.exports = { weightedAvg };
