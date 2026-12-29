function reverseVowels(s) {
  const v = new Set('aeiouAEIOU'),
    a = s.split('');
  let l = 0,
    r = a.length - 1;
  while (l < r) {
    if (!v.has(a[l])) l++;
    else if (!v.has(a[r])) r--;
    else {
      [a[l], a[r]] = [a[r], a[l]];
      l++;
      r--;
    }
  }
  return a.join('');
}

module.exports = { reverseVowels };
