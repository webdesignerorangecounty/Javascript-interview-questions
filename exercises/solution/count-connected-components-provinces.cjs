function findProvinces(mat) {
  const n = mat.length,
    seen = new Set();
  let cnt = 0;
  function dfs(i) {
    seen.add(i);
    for (let j = 0; j < n; j++) if (mat[i][j] && !seen.has(j)) dfs(j);
  }
  for (let i = 0; i < n; i++)
    if (!seen.has(i)) {
      cnt++;
      dfs(i);
    }
  return cnt;
}

module.exports = { findProvinces };
