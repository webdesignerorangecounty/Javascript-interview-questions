function zip(a, b) {
  const len = Math.max(a.length, b.length);
  const out = [];
  for (let i = 0; i < len; i++) out.push([a[i] ?? null, b[i] ?? null]);
  return out;
}

module.exports = { zip };
