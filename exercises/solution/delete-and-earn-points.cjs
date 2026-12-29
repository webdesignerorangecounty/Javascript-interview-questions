function deleteAndEarn(nums) {
  if (!nums.length) return 0;
  const max = Math.max(...nums),
    sum = new Array(max + 1).fill(0);
  for (const n of nums) sum[n] += n;
  let p2 = 0,
    p1 = 0;
  for (const v of sum) {
    const c = Math.max(p1, p2 + v);
    p2 = p1;
    p1 = c;
  }
  return p1;
}

module.exports = { deleteAndEarn };
