function hammingDistance(x, y) {
  let v = x ^ y,
    c = 0;
  while (v > 0) {
    c += v & 1;
    v >>>= 1;
  }
  return c;
}

module.exports = { hammingDistance };
