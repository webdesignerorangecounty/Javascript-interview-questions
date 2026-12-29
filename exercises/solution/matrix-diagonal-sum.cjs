function diagonalSum(m) {
  let s = 0,
    n = m.length;
  for (let i = 0; i < n; i++) {
    s += m[i][i];
    if (i !== n - 1 - i) s += m[i][n - 1 - i];
  }
  return s;
}

module.exports = { diagonalSum };
