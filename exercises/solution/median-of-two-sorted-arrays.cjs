function findMedianSortedArrays(a, b) {
  if (a.length > b.length) [a, b] = [b, a];
  const m = a.length,
    n = b.length;
  let l = 0,
    r = m;
  while (l <= r) {
    const i = (l + r) >> 1,
      j = Math.floor((m + n + 1) / 2) - i;
    const aL = i === 0 ? -Infinity : a[i - 1],
      aR = i === m ? Infinity : a[i];
    const bL = j === 0 ? -Infinity : b[j - 1],
      bR = j === n ? Infinity : b[j];
    if (aL <= bR && bL <= aR)
      return (m + n) % 2
        ? Math.max(aL, bL)
        : (Math.max(aL, bL) + Math.min(aR, bR)) / 2;
    if (aL > bR) r = i - 1;
    else l = i + 1;
  }
  return 0;
}

module.exports = { findMedianSortedArrays };
