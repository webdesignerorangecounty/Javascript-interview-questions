function minPathSum(grid) {
  const r = grid.length,
    c = grid[0].length,
    dp = [...grid[0]];
  for (let j = 1; j < c; j++) dp[j] += dp[j - 1];
  for (let i = 1; i < r; i++) {
    dp[0] += grid[i][0];
    for (let j = 1; j < c; j++) dp[j] = grid[i][j] + Math.min(dp[j], dp[j - 1]);
  }
  return dp[c - 1];
}

module.exports = { minPathSum };
