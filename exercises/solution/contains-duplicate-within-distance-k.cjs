function containsNearbyDuplicate(nums, k) {
  const m = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (m.has(nums[i]) && i - m.get(nums[i]) <= k) return true;
    m.set(nums[i], i);
  }
  return false;
}

module.exports = { containsNearbyDuplicate };
