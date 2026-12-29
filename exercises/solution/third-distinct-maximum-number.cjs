function thirdMax(nums) {
  const u = [...new Set(nums)].sort((a, b) => b - a);
  return u.length >= 3 ? u[2] : u[0];
}

module.exports = { thirdMax };
