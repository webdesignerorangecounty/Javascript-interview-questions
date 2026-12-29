function heightChecker(heights) {
  const s = [...heights].sort((a, b) => a - b);
  let c = 0;
  for (let i = 0; i < heights.length; i++) if (heights[i] !== s[i]) c++;
  return c;
}

module.exports = { heightChecker };
