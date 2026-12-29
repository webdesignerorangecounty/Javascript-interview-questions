function longestPalindromeSubseq(s) {
  const n = s.length;
  let dp = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const ndp = new Array(n).fill(0);
    ndp[i] = 1;
    for (let j = i + 1; j < n; j++)
      ndp[j] = s[i] === s[j] ? 2 + dp[j - 1] : Math.max(dp[j], ndp[j - 1]);
    dp = ndp;
  }
  return dp[n - 1];
}

module.exports = { longestPalindromeSubseq };
