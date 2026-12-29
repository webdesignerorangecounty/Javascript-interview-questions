function canFinish(n, prereqs) {
  const adj = Array.from({ length: n }, () => []),
    ind = new Array(n).fill(0);
  for (const [a, b] of prereqs) {
    adj[b].push(a);
    ind[a]++;
  }
  const q = [];
  for (let i = 0; i < n; i++) if (!ind[i]) q.push(i);
  let done = 0;
  while (q.length) {
    const u = q.shift();
    done++;
    for (const v of adj[u]) if (--ind[v] === 0) q.push(v);
  }
  return done === n;
}

module.exports = { canFinish };
