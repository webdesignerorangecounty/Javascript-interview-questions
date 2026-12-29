function bucketHistogram(nums, size) {
  const out = {};
  for (const n of nums) {
    const b = Math.floor(n / size) * size;
    out[b] = (out[b] || 0) + 1;
  }
  return out;
}

module.exports = { bucketHistogram };
