function applyArrayOps(nums) {
  const a = [...nums];
  for (let i = 0; i < a.length - 1; i++)
    if (a[i] === a[i + 1] && a[i] !== 0) {
      a[i] *= 2;
      a[i + 1] = 0;
    }
  const non = a.filter(Boolean);
  return [...non, ...new Array(a.length - non.length).fill(0)];
}

module.exports = { applyArrayOps };
