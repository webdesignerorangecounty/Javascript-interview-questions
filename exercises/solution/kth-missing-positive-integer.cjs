function findKthPositive(arr, k) {
  let l = 0,
    r = arr.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (arr[m] - (m + 1) < k) l = m + 1;
    else r = m - 1;
  }
  return l + k;
}

module.exports = { findKthPositive };
