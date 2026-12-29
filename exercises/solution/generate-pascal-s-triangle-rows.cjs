function generatePascal(rows) {
  const out = [];
  for (let i = 0; i < rows; i++) {
    const r = new Array(i + 1).fill(1);
    for (let j = 1; j < i; j++) r[j] = out[i - 1][j - 1] + out[i - 1][j];
    out.push(r);
  }
  return out;
}

module.exports = { generatePascal };
