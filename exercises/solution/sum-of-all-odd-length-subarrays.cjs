function sumOddLengthSubarrays(arr) {
  const n = arr.length;
  let ans = 0;
  for (let i = 0; i < n; i++) ans += Math.ceil(((i + 1) * (n - i)) / 2) * arr[i];
  return ans;
}

module.exports = { sumOddLengthSubarrays };
