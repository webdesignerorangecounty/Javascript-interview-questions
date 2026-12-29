function areOccurrencesEqual(s) {
  const m = new Map();
  for (const c of s) m.set(c, (m.get(c) || 0) + 1);
  return new Set(m.values()).size <= 1;
}

module.exports = { areOccurrencesEqual };
