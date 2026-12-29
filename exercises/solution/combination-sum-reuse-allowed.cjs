function combinationSum(cands, target) {
  const out = [];
  function dfs(idx, rem, cur) {
    if (rem === 0) return out.push([...cur]);
    if (rem < 0) return;
    for (let i = idx; i < cands.length; i++) {
      cur.push(cands[i]);
      dfs(i, rem - cands[i], cur);
      cur.pop();
    }
  }
  dfs(0, target, []);
  return out;
}

module.exports = { combinationSum };
