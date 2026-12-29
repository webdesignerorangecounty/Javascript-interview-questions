function countNegatives(grid) {
  let cnt = 0,
    r = 0,
    c = grid[0].length - 1;
  while (r < grid.length && c >= 0) {
    if (grid[r][c] < 0) {
      cnt += grid.length - r;
      c--;
    } else r++;
  }
  return cnt;
}

module.exports = { countNegatives };
