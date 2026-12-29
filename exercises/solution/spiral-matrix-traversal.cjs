function spiralOrder(mat) {
  if (!mat.length) return [];
  const out = [];
  let top = 0,
    bot = mat.length - 1,
    left = 0,
    right = mat[0].length - 1;
  while (top <= bot && left <= right) {
    for (let c = left; c <= right; c++) out.push(mat[top][c]);
    top++;
    for (let r = top; r <= bot; r++) out.push(mat[r][right]);
    right--;
    if (top <= bot) {
      for (let c = right; c >= left; c--) out.push(mat[bot][c]);
      bot--;
    }
    if (left <= right) {
      for (let r = bot; r >= top; r--) out.push(mat[r][left]);
      left++;
    }
  }
  return out;
}

module.exports = { spiralOrder };
