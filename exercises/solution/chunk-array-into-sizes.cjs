function chunk(arr, size = 1) {
  if (size <= 0) return [];
  const res = [];
  for (let i = 0; i < arr.length; i += size) res.push(arr.slice(i, i + size));
  return res;
}

module.exports = { chunk };
