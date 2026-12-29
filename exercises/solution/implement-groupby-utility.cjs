function groupBy(arr, key) {
  const out = Object.create(null);
  for (const item of arr) {
    const k = typeof key === 'function' ? key(item) : item[key];
    (out[k] ??= []).push(item);
  }
  return out;
}

module.exports = { groupBy };
