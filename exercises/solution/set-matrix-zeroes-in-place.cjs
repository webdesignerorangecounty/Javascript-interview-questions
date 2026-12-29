function setZeroes(m) {
  const rows = new Set(),
    cols = new Set();
  for (let r = 0; r < m.length; r++)
    for (let c = 0; c < m[0].length; c++)
      if (m[r][c] === 0) {
        rows.add(r);
        cols.add(c);
      }
  for (let r = 0; r < m.length; r++)
    for (let c = 0; c < m[0].length; c++)
      if (rows.has(r) || cols.has(c)) m[r][c] = 0;
  return m;
}

module.exports = { setZeroes };
