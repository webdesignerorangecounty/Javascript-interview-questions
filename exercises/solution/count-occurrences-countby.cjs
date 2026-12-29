function countBy(arr, by) {
  const counts = Object.create(null);
  for (const x of arr) {
    const k = typeof by === 'function' ? by(x) : x[by];
    counts[k] = (counts[k] ?? 0) + 1;
  }
  return counts;
}

module.exports = { countBy };
