function floodFill(img, sr, sc, color) {
  const g = img.map((r) => [...r]),
    orig = g[sr][sc];
  if (orig === color) return g;
  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] !== orig)
      return;
    g[r][c] = color;
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  }
  dfs(sr, sc);
  return g;
}

module.exports = { floodFill };
