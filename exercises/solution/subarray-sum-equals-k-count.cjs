function subarraySum(nums, k) {
  const map = new Map([[0, 1]]);
  let sum = 0,
    count = 0;
  for (const n of nums) {
    sum += n;
    count += map.get(sum - k) || 0;
    map.set(sum, (map.get(sum) || 0) + 1);
  }
  return count;
}

module.exports = { subarraySum };
