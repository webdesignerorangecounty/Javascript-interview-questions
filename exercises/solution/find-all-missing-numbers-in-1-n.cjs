function findDisappearedNumbers(nums) {
  const set = new Set(nums),
    out = [];
  for (let i = 1; i <= nums.length; i++) if (!set.has(i)) out.push(i);
  return out;
}

module.exports = { findDisappearedNumbers };
