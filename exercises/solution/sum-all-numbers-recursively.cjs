function sumNested(val) {
  if (typeof val === 'number') return val;
  if (!val || typeof val !== 'object') return 0;
  const items = Array.isArray(val) ? val : Object.values(val);
  return items.reduce((s, x) => s + sumNested(x), 0);
}

module.exports = { sumNested };
