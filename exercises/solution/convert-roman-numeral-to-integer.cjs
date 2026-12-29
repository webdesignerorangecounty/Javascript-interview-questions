function romanToInt(s) {
  const m = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let tot = 0;
  for (let i = 0; i < s.length; i++)
    tot += m[s[i]] < (m[s[i + 1]] || 0) ? -m[s[i]] : m[s[i]];
  return tot;
}

module.exports = { romanToInt };
