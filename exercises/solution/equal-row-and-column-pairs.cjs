function equalPairs(g) {
  const n = g.length,
    rm = new Map();
  for (const r of g) {
    const k = r.join(',');
    rm.set(k, (rm.get(k) || 0) + 1);
  }
  let ans = 0;
  for (let c = 0; c < n; c++) {
    const col = [];
    for (let r = 0; r < n; r++) col.push(g[r][c]);
    ans += rm.get(col.join(',')) || 0;
  }
  return ans;
}

module.exports = { equalPairs };
