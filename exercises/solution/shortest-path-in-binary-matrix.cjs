function shortestPathBinaryMatrix(grid) {
  const n = grid.length;
  if (grid[0][0] || grid[n - 1][n - 1]) return -1;
  const g = grid.map((r) => [...r]),
    q = [[0, 0, 1]];
  g[0][0] = 1;
  while (q.length) {
    const [r, c, d] = q.shift();
    if (r === n - 1 && c === n - 1) return d;
    for (let dr = -1; dr <= 1; dr++)
      for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr,
          nc = c + dc;
        if (nr >= 0 && nc >= 0 && nr < n && nc < n && g[nr][nc] === 0) {
          g[nr][nc] = 1;
          q.push([nr, nc, d + 1]);
        }
      }
  }
  return -1;
}

module.exports = { shortestPathBinaryMatrix };
