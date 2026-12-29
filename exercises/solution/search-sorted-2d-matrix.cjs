function searchMatrix(m, target) {
  if (!m.length) return false;
  const rows = m.length,
    cols = m[0].length;
  let l = 0,
    r = rows * cols - 1;
  while (l <= r) {
    const mid = (l + r) >> 1,
      val = m[Math.floor(mid / cols)][mid % cols];
    if (val === target) return true;
    if (val < target) l = mid + 1;
    else r = mid - 1;
  }
  return false;
}

module.exports = { searchMatrix };
