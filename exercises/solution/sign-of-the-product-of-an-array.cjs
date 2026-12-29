function arraySign(nums) {
  let s = 1;
  for (const n of nums) {
    if (n === 0) return 0;
    if (n < 0) s = -s;
  }
  return s;
}

module.exports = { arraySign };
