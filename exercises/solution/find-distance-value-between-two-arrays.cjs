function findTheDistanceValue(a, b, d) {
  return a.filter((x) => b.every((y) => Math.abs(x - y) > d)).length;
}

module.exports = { findTheDistanceValue };
