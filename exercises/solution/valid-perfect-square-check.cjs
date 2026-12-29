function isPerfectSquare(n) {
  let l = 1,
    r = n;
  while (l <= r) {
    const m = Math.floor((l + r) / 2),
      sq = m * m;
    if (sq === n) return true;
    if (sq < n) l = m + 1;
    else r = m - 1;
  }
  return false;
}

module.exports = { isPerfectSquare };
