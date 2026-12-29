function maxProfit(prices) {
  let min = Infinity,
    best = 0;
  for (const p of prices) {
    min = Math.min(min, p);
    best = Math.max(best, p - min);
  }
  return best;
}

module.exports = { maxProfit };
