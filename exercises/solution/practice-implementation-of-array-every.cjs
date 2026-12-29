function myEvery(arr, pred) {
  for (let i=0;i<arr.length;i++) if (!pred(arr[i], i, arr)) return false; return true;
}

module.exports = { myEvery };
