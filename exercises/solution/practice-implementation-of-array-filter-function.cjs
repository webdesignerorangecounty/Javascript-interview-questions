function myFilter(arr, cb) {
  const out = []; for (let i = 0; i < arr.length; i++) if (cb(arr[i], i, arr)) out.push(arr[i]); return out;
}

module.exports = { myFilter };
