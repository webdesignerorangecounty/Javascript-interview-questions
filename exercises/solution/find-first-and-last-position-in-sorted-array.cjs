function searchRange(nums, target) {
  const find = (first) => {
    let l = 0,
      r = nums.length - 1,
      ans = -1;
    while (l <= r) {
      const m = (l + r) >> 1;
      if (nums[m] === target) {
        ans = m;
        if (first) r = m - 1;
        else l = m + 1;
      } else if (nums[m] < target) l = m + 1;
      else r = m - 1;
    }
    return ans;
  };
  return [find(true), find(false)];
}

module.exports = { searchRange };
