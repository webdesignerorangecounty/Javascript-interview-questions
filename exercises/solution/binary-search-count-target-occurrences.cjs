function countOccurrencesSorted(nums, target) {
  const b = (f) => {
    let l = 0,
      r = nums.length - 1,
      ans = -1;
    while (l <= r) {
      const m = (l + r) >> 1;
      if (nums[m] === target) {
        ans = m;
        if (f) r = m - 1;
        else l = m + 1;
      } else if (nums[m] < target) l = m + 1;
      else r = m - 1;
    }
    return ans;
  };
  const first = b(true);
  return first === -1 ? 0 : b(false) - first + 1;
}

module.exports = { countOccurrencesSorted };
