function longestMountain(a) {
  let best = 0,
    i = 1;
  while (i < a.length - 1) {
    if (a[i] > a[i - 1] && a[i] > a[i + 1]) {
      let l = i - 1,
        r = i + 1;
      while (l > 0 && a[l] > a[l - 1]) l--;
      while (r < a.length - 1 && a[r] > a[r + 1]) r++;
      best = Math.max(best, r - l + 1);
      i = r + 1;
    } else i++;
  }
  return best;
}

module.exports = { longestMountain };
