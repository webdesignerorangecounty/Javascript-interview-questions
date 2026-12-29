function lengthOfLongestSubstring(s) {
  const seen = new Map();
  let l = 0,
    best = 0;
  for (let r = 0; r < s.length; r++) {
    if (seen.has(s[r]) && seen.get(s[r]) >= l) l = seen.get(s[r]) + 1;
    seen.set(s[r], r);
    best = Math.max(best, r - l + 1);
  }
  return best;
}

module.exports = { lengthOfLongestSubstring };
