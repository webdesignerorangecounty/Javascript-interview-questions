function findLengthSubarray(a, b) {
  let dp = new Array(b.length + 1).fill(0),
    best = 0;
  for (let i = 1; i <= a.length; i++) {
    const ndp = new Array(b.length + 1).fill(0);
    for (let j = 1; j <= b.length; j++)
      if (a[i - 1] === b[j - 1]) {
        ndp[j] = dp[j - 1] + 1;
        best = Math.max(best, ndp[j]);
      }
    dp = ndp;
  }
  return best;
}

module.exports = { findLengthSubarray };
