function checkInclusion(s1, s2) {
  if (s2.length < s1.length) return false;
  const need = new Array(26).fill(0),
    cur = new Array(26).fill(0);
  for (const c of s1) need[c.charCodeAt(0) - 97]++;
  const t = need.join(',');
  for (let i = 0; i < s2.length; i++) {
    cur[s2.charCodeAt(i) - 97]++;
    if (i >= s1.length) cur[s2.charCodeAt(i - s1.length) - 97]--;
    if (i >= s1.length - 1 && cur.join(',') === t) return true;
  }
  return false;
}

module.exports = { checkInclusion };
