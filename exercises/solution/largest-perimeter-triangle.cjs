function largestPerimeter(nums) {
  const s = [...nums].sort((a, b) => b - a);
  for (let i = 0; i < s.length - 2; i++)
    if (s[i] < s[i + 1] + s[i + 2]) return s[i] + s[i + 1] + s[i + 2];
  return 0;
}

module.exports = { largestPerimeter };
