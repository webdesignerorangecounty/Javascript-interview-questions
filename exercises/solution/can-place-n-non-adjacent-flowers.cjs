function canPlaceFlowers(bed, n) {
  const a = [...bed];
  let cnt = 0;
  for (let i = 0; i < a.length; i++)
    if (
      a[i] === 0 &&
      (i === 0 || a[i - 1] === 0) &&
      (i === a.length - 1 || a[i + 1] === 0)
    ) {
      a[i] = 1;
      cnt++;
    }
  return cnt >= n;
}

module.exports = { canPlaceFlowers };
