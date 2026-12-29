function nthUglyNumber(n) {
  const u = new Array(n);
  u[0] = 1;
  let i2 = 0,
    i3 = 0,
    i5 = 0;
  for (let i = 1; i < n; i++) {
    const nxt = Math.min(u[i2] * 2, u[i3] * 3, u[i5] * 5);
    u[i] = nxt;
    if (nxt === u[i2] * 2) i2++;
    if (nxt === u[i3] * 3) i3++;
    if (nxt === u[i5] * 5) i5++;
  }
  return u[n - 1];
}

module.exports = { nthUglyNumber };
