function myReduce(arr, cb, init) {
  const length = arr.length;
  if (typeof cb !== 'function') throw new TypeError('Callback required');
  let i = 0,
    acc = init;
  if (arguments.length < 3) {
    while (i < length && !(i in arr)) i++;
    if (i === length) throw new TypeError('No initial or present element');
    acc = arr[i++];
  }
  for (; i < length; i++) if (i in arr) acc = cb(acc, arr[i], i, arr);
  return acc;
}

module.exports = { myReduce };
