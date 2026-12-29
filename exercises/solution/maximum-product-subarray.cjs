function maxProduct(nums) {
  let min = nums[0],
    max = nums[0],
    best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i];
    const cands = [x, x * max, x * min];
    max = Math.max(...cands);
    min = Math.min(...cands);
    best = Math.max(best, max);
  }
  return best;
}

module.exports = { maxProduct };
