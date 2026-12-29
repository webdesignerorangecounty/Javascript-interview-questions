function keyBy(arr, key) {
  const out = {}; for (const item of arr) { const k = typeof key === 'function' ? key(item) : item[key]; out[k] = item; } return out;
}

module.exports = { keyBy };
