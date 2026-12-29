function runningSum(nums) {
  let s = 0;
  return nums.map((x) => (s += x));
}

module.exports = { runningSum };
