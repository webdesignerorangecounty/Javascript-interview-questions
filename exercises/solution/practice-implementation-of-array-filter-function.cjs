function myFilter(arr, cb) {
  const length = arr.length,
    out = [];
  if (typeof cb !== 'function') throw new TypeError('Callback required');
  for (let i = 0; i < length; i++)
    if (i in arr) {
      const v = arr[i];
      if (cb(v, i, arr)) out.push(v);
    }
  return out;
}

module.exports = { myFilter };
