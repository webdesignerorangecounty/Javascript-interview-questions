function differenceOfSum(nums) {
  let es = 0,
    ds = 0;
  for (let n of nums) {
    es += n;
    while (n > 0) {
      ds += n % 10;
      n = Math.floor(n / 10);
    }
  }
  return Math.abs(es - ds);
}

module.exports = { differenceOfSum };
