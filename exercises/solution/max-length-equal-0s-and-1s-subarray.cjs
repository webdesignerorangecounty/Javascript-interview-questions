function findMaxLengthBinary(nums) {
  const first = new Map([[0, -1]]);
  let bal = 0,
    best = 0;
  nums.forEach((n, i) => {
    bal += n === 1 ? 1 : -1;
    if (first.has(bal)) best = Math.max(best, i - first.get(bal));
    else first.set(bal, i);
  });
  return best;
}

module.exports = { findMaxLengthBinary };
