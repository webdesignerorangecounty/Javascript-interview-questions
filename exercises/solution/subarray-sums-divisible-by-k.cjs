function subarraysDivByK(nums, k) {
  const remCnt = new Array(k).fill(0);
  remCnt[0] = 1;
  let sum = 0,
    ans = 0;
  for (const n of nums) {
    sum += n;
    const r = ((sum % k) + k) % k;
    ans += remCnt[r];
    remCnt[r]++;
  }
  return ans;
}

module.exports = { subarraysDivByK };
