function mySqrt(x) {
  if (x < 2) return x;
  let l = 1,
    r = Math.floor(x / 2),
    ans = 1;
  while (l <= r) {
    const m = Math.floor((l + r) / 2);
    if (m * m <= x) {
      ans = m;
      l = m + 1;
    } else r = m - 1;
  }
  return ans;
}

module.exports = { mySqrt };
