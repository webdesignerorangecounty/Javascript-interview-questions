function validMountainArray(a) {
  const n = a.length;
  if (n < 3) return false;
  let i = 0;
  while (i + 1 < n && a[i] < a[i + 1]) i++;
  if (i === 0 || i === n - 1) return false;
  while (i + 1 < n && a[i] > a[i + 1]) i++;
  return i === n - 1;
}

module.exports = { validMountainArray };
