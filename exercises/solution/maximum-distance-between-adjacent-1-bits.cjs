function binaryGap(n) {
  let last = -1,
    best = 0,
    idx = 0;
  while (n > 0) {
    if (n & 1) {
      if (last !== -1) best = Math.max(best, idx - last);
      last = idx;
    }
    idx++;
    n >>>= 1;
  }
  return best;
}

module.exports = { binaryGap };
