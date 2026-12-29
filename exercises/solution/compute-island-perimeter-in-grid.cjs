function islandPerimeter(g) {
  let p = 0;
  for (let r = 0; r < g.length; r++)
    for (let c = 0; c < g[0].length; c++)
      if (g[r][c] === 1) {
        p += 4;
        if (r > 0 && g[r - 1][c]) p -= 2;
        if (c > 0 && g[r][c - 1]) p -= 2;
      }
  return p;
}

module.exports = { islandPerimeter };
