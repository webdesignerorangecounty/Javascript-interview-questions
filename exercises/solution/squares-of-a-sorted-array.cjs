function sortedSquares(nums) {
  const res = new Array(nums.length);
  let l = 0,
    r = nums.length - 1,
    p = r;
  while (l <= r) {
    if (Math.abs(nums[l]) > Math.abs(nums[r])) res[p--] = nums[l] * nums[l++];
    else res[p--] = nums[r] * nums[r--];
  }
  return res;
}

module.exports = { sortedSquares };
