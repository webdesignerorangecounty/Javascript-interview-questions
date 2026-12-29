function isToeplitzMatrix(m) {
  for (let r = 1; r < m.length; r++)
    for (let c = 1; c < m[0].length; c++)
      if (m[r][c] !== m[r - 1][c - 1]) return false;
  return true;
}

module.exports = { isToeplitzMatrix };
