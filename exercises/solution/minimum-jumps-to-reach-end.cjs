function minJumps(nums) {
  if (nums.length < 2) return 0;
  let jumps = 0,
    end = 0,
    far = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    if (i > far) return -1;
    far = Math.max(far, i + nums[i]);
    if (i === end) {
      if (far === end) return -1;
      jumps++;
      end = far;
      if (end >= nums.length - 1) return jumps;
    }
  }
  return -1;
}

module.exports = { minJumps };
