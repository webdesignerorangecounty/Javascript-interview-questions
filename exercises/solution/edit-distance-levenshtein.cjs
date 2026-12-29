function minDistance(a, b) {
  const m = a.length,
    n = b.length;
  let dp = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const ndp = [i];
    for (let j = 1; j <= n; j++)
      ndp[j] =
        a[i - 1] === b[j - 1]
          ? dp[j - 1]
          : 1 + Math.min(dp[j], ndp[j - 1], dp[j - 1]);
    dp = ndp;
  }
  return dp[n];
}

module.exports = { minDistance };
