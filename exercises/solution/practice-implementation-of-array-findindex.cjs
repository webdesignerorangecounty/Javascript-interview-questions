function myFindIndex(arr, pred) {
  for (let i = 0; i < arr.length; i++) if (pred(arr[i], i, arr)) return i;
  return -1;
}

module.exports = { myFindIndex };
