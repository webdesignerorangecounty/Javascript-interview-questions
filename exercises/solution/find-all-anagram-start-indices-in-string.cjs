function findAnagrams(s, p) {
  if (s.length < p.length) return [];
  const need = new Array(26).fill(0),
    cur = new Array(26).fill(0);
  for (const c of p) need[c.charCodeAt(0) - 97]++;
  const key = need.join(','),
    res = [];
  for (let i = 0; i < s.length; i++) {
    cur[s.charCodeAt(i) - 97]++;
    if (i >= p.length) cur[s.charCodeAt(i - p.length) - 97]--;
    if (i >= p.length - 1 && cur.join(',') === key) res.push(i - p.length + 1);
  }
  return res;
}

module.exports = { findAnagrams };
