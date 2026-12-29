function sameSign(a, b) {
  return (a ^ b) >= 0;
}

module.exports = { sameSign };
