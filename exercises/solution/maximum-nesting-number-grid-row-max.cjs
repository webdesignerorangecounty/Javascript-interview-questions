function deleteGreatestValue(grid) {
  const rows = grid.map((r) => [...r].sort((a, b) => a - b));
  let ans = 0;
  for (let c = 0; c < rows[0].length; c++)
    ans += Math.max(...rows.map((r) => r[c]));
  return ans;
}

module.exports = { deleteGreatestValue };
