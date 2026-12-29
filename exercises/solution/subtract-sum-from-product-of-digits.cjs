function subtractProductAndSum(n) {
  let p = 1,
    s = 0;
  while (n > 0) {
    const d = n % 10;
    p *= d;
    s += d;
    n = Math.floor(n / 10);
  }
  return p - s;
}

module.exports = { subtractProductAndSum };
