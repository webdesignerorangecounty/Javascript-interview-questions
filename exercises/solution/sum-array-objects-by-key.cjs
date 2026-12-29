function sumBy(arr, key) {
  return arr.reduce(
    (s, item) => s + (typeof key === 'function' ? key(item) : item[key] || 0),
    0
  );
}

module.exports = { sumBy };
