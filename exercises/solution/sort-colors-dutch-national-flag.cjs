function sortColors(nums) {
  let l = 0,
    m = 0,
    h = nums.length - 1;
  while (m <= h) {
    if (nums[m] === 0) {
      [nums[l], nums[m]] = [nums[m], nums[l]];
      l++;
      m++;
    } else if (nums[m] === 1) m++;
    else {
      [nums[m], nums[h]] = [nums[h], nums[m]];
      h--;
    }
  }
  return nums;
}

module.exports = { sortColors };
