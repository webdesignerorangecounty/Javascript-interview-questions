function lcs(a, b) {
  const m = a.length,
    n = b.length;
  let dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= m; i++) {
    const ndp = new Array(n + 1).fill(0);
    for (let j = 1; j <= n; j++)
      ndp[j] = a[i - 1] === b[j - 1] ? dp[j - 1] + 1 : Math.max(dp[j], ndp[j - 1]);
    dp = ndp;
  }
  return dp[n];
}

module.exports = { lcs };
