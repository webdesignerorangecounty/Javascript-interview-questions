function singleNonDuplicate(nums) {
  let l = 0,
    r = nums.length - 1;
  while (l < r) {
    let m = (l + r) >> 1;
    if (m % 2) m--;
    if (nums[m] === nums[m + 1]) l = m + 2;
    else r = m;
  }
  return nums[l];
}

module.exports = { singleNonDuplicate };
