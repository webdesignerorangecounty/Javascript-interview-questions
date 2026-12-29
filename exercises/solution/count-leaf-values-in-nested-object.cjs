function countLeaves(obj) {
  if (obj === null || typeof obj !== 'object') return 1;
  let sum = 0;
  for (const v of Object.values(obj)) sum += countLeaves(v);
  return sum;
}

module.exports = { countLeaves };
