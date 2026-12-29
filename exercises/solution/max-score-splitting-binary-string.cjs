function maxScoreSplit(s) {
  let ones = 0;
  for (const c of s) if (c === '1') ones++;
  let zeros = 0,
    best = 0;
  for (let i = 0; i < s.length - 1; i++) {
    if (s[i] === '0') zeros++;
    else ones--;
    best = Math.max(best, zeros + ones);
  }
  return best;
}

module.exports = { maxScoreSplit };
