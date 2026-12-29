function groupBy(arr, key) {
  const out = {}; for (const item of arr) { const k = typeof key === 'function' ? key(item) : item[key]; (out[k] ||= []).push(item); } return out;
}

module.exports = { groupBy };
