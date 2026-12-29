function leftRightDifference(nums) {
  const tot = nums.reduce((a, b) => a + b, 0);
  let l = 0;
  return nums.map((x) => {
    const r = tot - l - x;
    const d = Math.abs(l - r);
    l += x;
    return d;
  });
}

module.exports = { leftRightDifference };
