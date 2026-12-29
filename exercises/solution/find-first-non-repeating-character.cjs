function firstUniqueChar(str) {
  const m = new Map();
  for (const c of str) m.set(c, (m.get(c) || 0) + 1);
  for (const c of str) if (m.get(c) === 1) return c;
  return null;
}

module.exports = { firstUniqueChar };
