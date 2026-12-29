function diagonalSort(mat) {
  const R = mat.length,
    C = mat[0].length,
    m = new Map();
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      if (!m.has(r - c)) m.set(r - c, []);
      m.get(r - c).push(mat[r][c]);
    }
  for (const arr of m.values()) arr.sort((a, b) => b - a);
  const out = mat.map((r) => [...r]);
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) out[r][c] = m.get(r - c).pop();
  return out;
}

module.exports = { diagonalSort };
