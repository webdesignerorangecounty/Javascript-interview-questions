function numIdenticalPairs(nums) {
  const m = new Map();
  let ans = 0;
  for (const x of nums) {
    const c = m.get(x) || 0;
    ans += c;
    m.set(x, c + 1);
  }
  return ans;
}

module.exports = { numIdenticalPairs };
