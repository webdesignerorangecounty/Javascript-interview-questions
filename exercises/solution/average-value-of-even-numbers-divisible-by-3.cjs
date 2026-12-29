function averageEvenDiv3(nums) {
  const f = nums.filter((x) => x % 6 === 0);
  return f.length ? Math.floor(f.reduce((a, b) => a + b, 0) / f.length) : 0;
}

module.exports = { averageEvenDiv3 };
