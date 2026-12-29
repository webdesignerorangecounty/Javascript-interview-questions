function fastPow(x, n) {
  if (n === 0) return 1;
  if (n < 0) return 1 / fastPow(x, -n);
  let res = 1,
    base = x;
  while (n > 0) {
    if (n % 2 === 1) res *= base;
    base *= base;
    n = Math.floor(n / 2);
  }
  return res;
}

module.exports = { fastPow };
