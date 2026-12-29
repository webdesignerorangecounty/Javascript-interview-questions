function minimumTotalTriangle(tri) {
  const dp = [...tri[tri.length - 1]];
  for (let r = tri.length - 2; r >= 0; r--)
    for (let c = 0; c <= r; c++) dp[c] = tri[r][c] + Math.min(dp[c], dp[c + 1]);
  return dp[0];
}

module.exports = { minimumTotalTriangle };
