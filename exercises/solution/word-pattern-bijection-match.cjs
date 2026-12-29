function wordPattern(pat, s) {
  const w = s.split(' ');
  if (pat.length !== w.length) return false;
  const m1 = new Map(),
    m2 = new Map();
  for (let i = 0; i < pat.length; i++) {
    const ch = pat[i],
      wd = w[i];
    if ((m1.has(ch) && m1.get(ch) !== wd) || (m2.has(wd) && m2.get(wd) !== ch))
      return false;
    m1.set(ch, wd);
    m2.set(wd, ch);
  }
  return true;
}

module.exports = { wordPattern };
