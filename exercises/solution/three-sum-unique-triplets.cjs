function threeSum(nums) {
  const s = [...nums].sort((a, b) => a - b),
    out = [];
  for (let i = 0; i < s.length - 2; i++) {
    if (i > 0 && s[i] === s[i - 1]) continue;
    let l = i + 1,
      r = s.length - 1;
    while (l < r) {
      const sum = s[i] + s[l] + s[r];
      if (sum === 0) {
        out.push([s[i], s[l], s[r]]);
        while (l < r && s[l] === s[l + 1]) l++;
        while (l < r && s[r] === s[r - 1]) r--;
        l++;
        r--;
      } else if (sum < 0) l++;
      else r--;
    }
  }
  return out;
}

module.exports = { threeSum };
