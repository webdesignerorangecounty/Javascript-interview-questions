function maxAreaOfIsland(grid) {
  const g = grid.map((r) => [...r]);
  let best = 0;
  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] !== 1)
      return 0;
    g[r][c] = 0;
    return 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1);
  }
  for (let r = 0; r < g.length; r++)
    for (let c = 0; c < g[0].length; c++)
      if (g[r][c] === 1) best = Math.max(best, dfs(r, c));
  return best;
}

module.exports = { maxAreaOfIsland };
