function removeDuplicates(nums) {
  if (!nums.length) return 0;
  let w = 1;
  for (let i = 1; i < nums.length; i++)
    if (nums[i] !== nums[i - 1]) nums[w++] = nums[i];
  return w;
}

module.exports = { removeDuplicates };
