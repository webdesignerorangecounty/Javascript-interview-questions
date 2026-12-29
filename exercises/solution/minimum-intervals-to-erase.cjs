function eraseOverlap(intervals) {
  if (!intervals.length) return 0;
  const s = [...intervals].sort((a, b) => a[1] - b[1]);
  let end = s[0][1],
    drop = 0;
  for (let i = 1; i < s.length; i++) {
    if (s[i][0] < end) drop++;
    else end = s[i][1];
  }
  return drop;
}

module.exports = { eraseOverlap };
