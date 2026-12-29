function kWeakestRows(mat, k) {
  return mat
    .map((r, i) => [r.reduce((a, b) => a + b, 0), i])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1])
    .slice(0, k)
    .map((x) => x[1]);
}

module.exports = { kWeakestRows };
