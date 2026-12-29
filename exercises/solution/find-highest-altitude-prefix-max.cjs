function largestAltitude(gain) {
  let cur = 0,
    best = 0;
  for (const g of gain) {
    cur += g;
    best = Math.max(best, cur);
  }
  return best;
}

module.exports = { largestAltitude };
