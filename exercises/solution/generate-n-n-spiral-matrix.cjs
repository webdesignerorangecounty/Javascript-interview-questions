function generateSpiral(n) {
  const m = Array.from({ length: n }, () => new Array(n).fill(0));
  let top = 0,
    bot = n - 1,
    left = 0,
    right = n - 1,
    v = 1;
  while (top <= bot && left <= right) {
    for (let c = left; c <= right; c++) m[top][c] = v++;
    top++;
    for (let r = top; r <= bot; r++) m[r][right] = v++;
    right--;
    for (let c = right; c >= left; c--) m[bot][c] = v++;
    bot--;
    for (let r = bot; r >= top; r--) m[r][left] = v++;
    left++;
  }
  return m;
}

module.exports = { generateSpiral };
