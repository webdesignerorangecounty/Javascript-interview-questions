function keyBy(arr, key) {
  const out = Object.create(null);
  for (const item of arr)
    out[typeof key === 'function' ? key(item) : item[key]] = item;
  return out;
}

module.exports = { keyBy };
