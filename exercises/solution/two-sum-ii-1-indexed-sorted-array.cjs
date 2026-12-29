function twoSumSorted(nums, target) {
  let l = 0,
    r = nums.length - 1;
  while (l < r) {
    const s = nums[l] + nums[r];
    if (s === target) return [l + 1, r + 1];
    if (s < target) l++;
    else r--;
  }
  return [];
}

module.exports = { twoSumSorted };
