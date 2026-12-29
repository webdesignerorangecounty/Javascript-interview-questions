function luckyNumbers(m) {
  const rowMins = m.map((r) => Math.min(...r));
  const out = [];
  for (let c = 0; c < m[0].length; c++) {
    let colMax = -Infinity;
    for (let r = 0; r < m.length; r++) colMax = Math.max(colMax, m[r][c]);
    if (rowMins.includes(colMax)) out.push(colMax);
  }
  return out;
}

module.exports = { luckyNumbers };
