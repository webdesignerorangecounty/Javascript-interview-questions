function uniqBy(arr, by) {
  const seen = new Set();
  const res = [];
  for (const item of arr) {
    const k = typeof by === 'function' ? by(item) : item[by];
    if (!seen.has(k)) {
      seen.add(k);
      res.push(item);
    }
  }
  return res;
}

module.exports = { uniqBy };
