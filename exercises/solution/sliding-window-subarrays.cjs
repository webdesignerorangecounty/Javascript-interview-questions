function windows(arr, k) {
  if (k <= 0 || k > arr.length) return [];
  const out = [];
  for (let i = 0; i <= arr.length - k; i++) out.push(arr.slice(i, i + k));
  return out;
}

module.exports = { windows };
