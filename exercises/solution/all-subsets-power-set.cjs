function subsets(nums) {
  const out = [[]];
  for (const n of nums) {
    const len = out.length;
    for (let i = 0; i < len; i++) out.push([...out[i], n]);
  }
  return out;
}

module.exports = { subsets };
