function largestRectangleArea(heights) {
  const st = [-1];
  let max = 0;
  for (let i = 0; i <= heights.length; i++) {
    const h = i === heights.length ? 0 : heights[i];
    while (st.length > 1 && heights[st[st.length - 1]] > h) {
      const ht = heights[st.pop()];
      max = Math.max(max, ht * (i - st[st.length - 1] - 1));
    }
    st.push(i);
  }
  return max;
}

module.exports = { largestRectangleArea };
