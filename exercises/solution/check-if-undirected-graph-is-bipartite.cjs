function isBipartite(adj) {
  const n = adj.length,
    col = new Array(n).fill(0);
  for (let i = 0; i < n; i++)
    if (col[i] === 0) {
      col[i] = 1;
      const q = [i];
      while (q.length) {
        const u = q.shift();
        for (const v of adj[u]) {
          if (col[v] === col[u]) return false;
          if (col[v] === 0) {
            col[v] = -col[u];
            q.push(v);
          }
        }
      }
    }
  return true;
}

module.exports = { isBipartite };
