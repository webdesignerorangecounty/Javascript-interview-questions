function arrangeCoins(n) {
  let l = 0,
    r = n;
  while (l <= r) {
    const m = Math.floor((l + r) / 2),
      need = (m * (m + 1)) / 2;
    if (need === n) return m;
    if (need < n) l = m + 1;
    else r = m - 1;
  }
  return r;
}

module.exports = { arrangeCoins };
