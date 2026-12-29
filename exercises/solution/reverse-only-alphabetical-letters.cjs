function reverseOnlyLetters(s) {
  const a = s.split('');
  const isL = (c) => /[a-zA-Z]/.test(c);
  let l = 0,
    r = a.length - 1;
  while (l < r) {
    if (!isL(a[l])) l++;
    else if (!isL(a[r])) r--;
    else {
      [a[l], a[r]] = [a[r], a[l]];
      l++;
      r--;
    }
  }
  return a.join('');
}

module.exports = { reverseOnlyLetters };
