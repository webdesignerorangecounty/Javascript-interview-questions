function peakIndexInMountain(arr) {
  let l = 0,
    r = arr.length - 1;
  while (l < r) {
    const m = (l + r) >> 1;
    if (arr[m] < arr[m + 1]) l = m + 1;
    else r = m;
  }
  return l;
}

module.exports = { peakIndexInMountain };
