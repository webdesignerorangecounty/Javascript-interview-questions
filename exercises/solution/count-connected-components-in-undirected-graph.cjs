function countComponents(n, edges) {
  const p = Array.from({ length: n }, (_, i) => i);
  const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));
  let comp = n;
  for (const [u, v] of edges) {
    const pu = find(u),
      pv = find(v);
    if (pu !== pv) {
      p[pu] = pv;
      comp--;
    }
  }
  return comp;
}

module.exports = { countComponents };
