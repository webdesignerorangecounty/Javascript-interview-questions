function transpose(m) {
  const R = m.length,
    C = m[0].length,
    out = Array.from({ length: C }, () => new Array(R));
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) out[c][r] = m[r][c];
  return out;
}

module.exports = { transpose };
