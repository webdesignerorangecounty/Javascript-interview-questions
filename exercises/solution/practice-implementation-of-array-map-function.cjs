function myMap(arr, cb) {
  const length = arr.length;
  const out = new Array(length);
  if (typeof cb !== 'function') throw new TypeError('Callback required');
  for (let i = 0; i < length; i++) if (i in arr) out[i] = cb(arr[i], i, arr);
  return out;
}

module.exports = { myMap };
