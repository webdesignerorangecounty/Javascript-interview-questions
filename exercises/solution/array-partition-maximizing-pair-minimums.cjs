function arrayPairSum(nums) {
  const s = [...nums].sort((a, b) => a - b);
  let sum = 0;
  for (let i = 0; i < s.length; i += 2) sum += s[i];
  return sum;
}

module.exports = { arrayPairSum };
