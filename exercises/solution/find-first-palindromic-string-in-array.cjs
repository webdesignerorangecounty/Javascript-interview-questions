function firstPalindrome(words) {
  const isP = (w) => {
    let l = 0,
      r = w.length - 1;
    while (l < r) if (w[l++] !== w[r--]) return false;
    return true;
  };
  return words.find(isP) || '';
}

module.exports = { firstPalindrome };
