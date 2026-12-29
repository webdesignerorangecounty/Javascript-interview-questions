function productExceptSelf(nums) {
  const res = new Array(nums.length).fill(1);
  let pre = 1;
  for (let i = 0; i < nums.length; i++) {
    res[i] = pre;
    pre *= nums[i];
  }
  let suf = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    res[i] *= suf;
    suf *= nums[i];
  }
  return res;
}

module.exports = { productExceptSelf };
