function resolveOrder(deps) {
  const res = [],
    visited = new Set(),
    visiting = new Set();
  function dfs(n) {
    if (visiting.has(n)) throw new Error('Cycle');
    if (visited.has(n)) return;
    visiting.add(n);
    for (const d of deps[n] || []) dfs(d);
    visiting.delete(n);
    visited.add(n);
    res.push(n);
  }
  for (const k of Object.keys(deps)) dfs(k);
  return res;
}

module.exports = { resolveOrder };
