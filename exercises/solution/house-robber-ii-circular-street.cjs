function robCircle(nums) {
  if (nums.length === 1) return nums[0];
  const line = (a) => {
    let p2 = 0,
      p1 = 0;
    for (const n of a) {
      const c = Math.max(p1, p2 + n);
      p2 = p1;
      p1 = c;
    }
    return p1;
  };
  return Math.max(line(nums.slice(0, -1)), line(nums.slice(1)));
}

module.exports = { robCircle };
