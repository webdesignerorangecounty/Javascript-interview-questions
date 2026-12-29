function matrixReshape(m, r, c) {
  const flat = m.flat();
  if (flat.length !== r * c) return m;
  const out = [];
  for (let i = 0; i < flat.length; i += c) out.push(flat.slice(i, i + c));
  return out;
}

module.exports = { matrixReshape };
