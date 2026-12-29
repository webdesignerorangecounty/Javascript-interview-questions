function shipWithinDays(weights, days) {
  let l = Math.max(...weights),
    r = weights.reduce((a, b) => a + b, 0);
  while (l < r) {
    const m = (l + r) >> 1;
    let d = 1,
      cur = 0;
    for (const w of weights) {
      if (cur + w > m) {
        d++;
        cur = 0;
      }
      cur += w;
    }
    if (d <= days) r = m;
    else l = m + 1;
  }
  return l;
}

module.exports = { shipWithinDays };
