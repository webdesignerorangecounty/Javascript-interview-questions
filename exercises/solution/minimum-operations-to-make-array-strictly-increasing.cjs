function minOperationsInc(nums) {
  let ops = 0,
    prev = -Infinity;
  for (const n of nums) {
    if (n <= prev) {
      const nxt = prev + 1;
      ops += nxt - n;
      prev = nxt;
    } else prev = n;
  }
  return ops;
}

module.exports = { minOperationsInc };
