function validPath(n, edges, src, dst) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const seen = new Set([src]),
    q = [src];
  while (q.length) {
    const u = q.shift();
    if (u === dst) return true;
    for (const v of adj[u])
      if (!seen.has(v)) {
        seen.add(v);
        q.push(v);
      }
  }
  return false;
}

module.exports = { validPath };
