function mySome(arr, pred) {
  for (let i=0;i<arr.length;i++) if (pred(arr[i], i, arr)) return true; return false;
}

module.exports = { mySome };
