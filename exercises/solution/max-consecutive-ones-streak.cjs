function findMaxConsecutiveOnes(nums) {
  let c = 0,
    best = 0;
  for (const n of nums) {
    c = n === 1 ? c + 1 : 0;
    best = Math.max(best, c);
  }
  return best;
}

module.exports = { findMaxConsecutiveOnes };
