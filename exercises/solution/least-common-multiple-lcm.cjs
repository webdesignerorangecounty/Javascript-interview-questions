function lcm(a, b) {
  if (!a || !b) return 0;
  let x = Math.abs(a),
    y = Math.abs(b);
  while (y) {
    [x, y] = [y, x % y];
  }
  return Math.abs(a * b) / x;
}

module.exports = { lcm };
