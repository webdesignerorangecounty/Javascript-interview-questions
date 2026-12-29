function characterReplacement(s, k) {
  const cnt = new Array(26).fill(0);
  let l = 0,
    maxC = 0,
    best = 0;
  for (let r = 0; r < s.length; r++) {
    const idx = s.charCodeAt(r) - 65;
    maxC = Math.max(maxC, ++cnt[idx]);
    while (r - l + 1 - maxC > k) cnt[s.charCodeAt(l++) - 65]--;
    best = Math.max(best, r - l + 1);
  }
  return best;
}

module.exports = { characterReplacement };
