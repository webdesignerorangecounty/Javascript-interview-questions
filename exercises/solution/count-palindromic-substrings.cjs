function countSubstrings(s) {
  let cnt = 0;
  const exp = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      cnt++;
      l--;
      r++;
    }
  };
  for (let i = 0; i < s.length; i++) {
    exp(i, i);
    exp(i, i + 1);
  }
  return cnt;
}

module.exports = { countSubstrings };
