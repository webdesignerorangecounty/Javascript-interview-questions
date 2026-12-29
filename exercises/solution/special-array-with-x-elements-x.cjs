function specialArray(nums) {
  const s = [...nums].sort((a, b) => a - b),
    n = s.length;
  for (let x = 1; x <= n; x++) {
    const idx = s.findIndex((v) => v >= x);
    if (idx !== -1 && n - idx === x) return x;
  }
  return -1;
}

module.exports = { specialArray };
