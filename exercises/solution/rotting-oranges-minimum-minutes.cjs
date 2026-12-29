function orangesRotting(grid) {
  const g = grid.map((r) => [...r]),
    q = [];
  let fresh = 0,
    mins = 0;
  for (let r = 0; r < g.length; r++)
    for (let c = 0; c < g[0].length; c++) {
      if (g[r][c] === 2) q.push([r, c]);
      else if (g[r][c] === 1) fresh++;
    }
  while (q.length && fresh > 0) {
    mins++;
    const sz = q.length;
    for (let k = 0; k < sz; k++) {
      const [r, c] = q.shift();
      for (const [dr, dc] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const nr = r + dr,
          nc = c + dc;
        if (
          nr >= 0 &&
          nc >= 0 &&
          nr < g.length &&
          nc < g[0].length &&
          g[nr][nc] === 1
        ) {
          g[nr][nc] = 2;
          fresh--;
          q.push([nr, nc]);
        }
      }
    }
  }
  return fresh === 0 ? mins : -1;
}

module.exports = { orangesRotting };
