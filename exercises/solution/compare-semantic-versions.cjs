function compareSemver(a, b) {
  function parse(s) {
    const m =
      /^(0|[1-9]\d*)(?:\.(0|[1-9]\d*))?(?:\.(0|[1-9]\d*))?(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/.exec(
        s
      );
    if (!m) throw new SyntaxError('Invalid version');
    const pre = m[4]?.split('.') ?? [];
    if (pre.some((v) => /^\d+$/.test(v) && v.length > 1 && v[0] === '0'))
      throw new SyntaxError('Invalid numeric prerelease identifier');
    return { core: [BigInt(m[1]), BigInt(m[2] ?? 0), BigInt(m[3] ?? 0)], pre };
  }
  const x = parse(a),
    y = parse(b);
  const cmp = (u, v) => (u === v ? 0 : u > v ? 1 : -1);
  for (let i = 0; i < 3; i++) {
    const d = cmp(x.core[i], y.core[i]);
    if (d) return d;
  }
  if (!x.pre.length || !y.pre.length) return cmp(!x.pre.length, !y.pre.length);
  for (let i = 0; i < Math.min(x.pre.length, y.pre.length); i++) {
    const u = x.pre[i],
      v = y.pre[i],
      un = /^\d+$/.test(u),
      vn = /^\d+$/.test(v);
    const d =
      un && vn ? cmp(BigInt(u), BigInt(v)) : un !== vn ? (un ? -1 : 1) : cmp(u, v);
    if (d) return d;
  }
  return cmp(x.pre.length, y.pre.length);
}

module.exports = { compareSemver };
