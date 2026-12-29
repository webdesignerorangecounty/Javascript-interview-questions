function dominantIndex(nums) {
  let max = -Infinity,
    idx = -1,
    sec = -Infinity;
  nums.forEach((n, i) => {
    if (n > max) {
      sec = max;
      max = n;
      idx = i;
    } else if (n > sec) sec = n;
  });
  return max >= 2 * sec ? idx : -1;
}

module.exports = { dominantIndex };
