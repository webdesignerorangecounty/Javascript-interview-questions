function mySome(arr, pred) {
  const length = arr.length;
  if (typeof pred !== 'function') throw new TypeError('Callback required');
  for (let i = 0; i < length; i++)
    if (i in arr && pred(arr[i], i, arr)) return true;
  return false;
}

module.exports = { mySome };
