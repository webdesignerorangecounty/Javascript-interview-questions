function validPalindromeII(s) {
  const chk = (l, r) => {
    while (l < r) if (s[l++] !== s[r--]) return false;
    return true;
  };
  let l = 0,
    r = s.length - 1;
  while (l < r) {
    if (s[l] !== s[r]) return chk(l + 1, r) || chk(l, r - 1);
    l++;
    r--;
  }
  return true;
}

module.exports = { validPalindromeII };
