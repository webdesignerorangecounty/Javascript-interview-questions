function without(arr, ...drop) {
  const s = new Set(drop);
  return arr.filter((x) => !s.has(x));
}

module.exports = { without };
