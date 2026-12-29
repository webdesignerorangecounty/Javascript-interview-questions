function nthLargest(arr, n) {
  const u = Array.from(new Set(arr)).sort((a, b) => b - a);
  return u[n - 1] ?? null;
}

module.exports = { nthLargest };
