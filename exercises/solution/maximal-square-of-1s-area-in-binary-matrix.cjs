function maximalSquare(m) {
  const R = m.length,
    C = m[0].length;
  let dp = new Array(C + 1).fill(0),
    best = 0;
  for (let r = 1; r <= R; r++) {
    const ndp = new Array(C + 1).fill(0);
    for (let c = 1; c <= C; c++)
      if (m[r - 1][c - 1] === '1') {
        ndp[c] = 1 + Math.min(dp[c], ndp[c - 1], dp[c - 1]);
        best = Math.max(best, ndp[c]);
      }
    dp = ndp;
  }
  return best * best;
}

module.exports = { maximalSquare };
