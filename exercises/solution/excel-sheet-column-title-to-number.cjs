function titleToNumber(col) {
  let ans = 0;
  for (const c of col) ans = ans * 26 + (c.charCodeAt(0) - 64);
  return ans;
}

module.exports = { titleToNumber };
