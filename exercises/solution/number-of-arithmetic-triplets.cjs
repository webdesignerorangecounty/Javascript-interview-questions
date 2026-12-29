function arithmeticTriplets(nums, diff) {
  const s = new Set(nums);
  return nums.filter((x) => s.has(x + diff) && s.has(x + 2 * diff)).length;
}

module.exports = { arithmeticTriplets };
