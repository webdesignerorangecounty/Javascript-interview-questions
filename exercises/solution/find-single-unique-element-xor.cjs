function singleNumber(nums) {
  return nums.reduce((a, b) => a ^ b, 0);
}

module.exports = { singleNumber };
