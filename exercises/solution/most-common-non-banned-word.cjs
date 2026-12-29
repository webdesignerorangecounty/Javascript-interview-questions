function mostCommonWord(p, banned) {
  const ban = new Set(banned.map((w) => w.toLowerCase())),
    m = new Map();
  let best = '',
    max = 0;
  for (const w of p.toLowerCase().match(/[a-z]+/g) || []) {
    if (!ban.has(w)) {
      const c = (m.get(w) || 0) + 1;
      m.set(w, c);
      if (c > max) {
        max = c;
        best = w;
      }
    }
  }
  return best;
}

module.exports = { mostCommonWord };
