function reverseInt(x) {
  const sign = x < 0 ? -1 : 1;
  const r = Number(String(Math.abs(x)).split('').reverse().join('')) * sign;
  return r < -2147483648 || r > 2147483647 ? 0 : r;
}

module.exports = { reverseInt };
