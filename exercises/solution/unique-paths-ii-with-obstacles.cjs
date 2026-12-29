function uniquePathsWithObstacles(g) {
  if (g[0][0] === 1) return 0;
  const cols = g[0].length,
    dp = new Array(cols).fill(0);
  dp[0] = 1;
  for (const row of g)
    for (let c = 0; c < cols; c++) {
      if (row[c] === 1) dp[c] = 0;
      else if (c > 0) dp[c] += dp[c - 1];
    }
  return dp[cols - 1];
}

module.exports = { uniquePathsWithObstacles };
