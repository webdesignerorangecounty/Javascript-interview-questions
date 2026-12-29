function balancedStringSplit(s) {
  let bal = 0,
    cnt = 0;
  for (const c of s) {
    bal += c === 'L' ? 1 : -1;
    if (bal === 0) cnt++;
  }
  return cnt;
}

module.exports = { balancedStringSplit };
