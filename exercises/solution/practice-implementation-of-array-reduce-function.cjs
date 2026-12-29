function myReduce(arr, cb, init) {
  let hasInit = arguments.length >= 3; if (!hasInit && arr.length === 0) throw new TypeError('Empty'); let acc = hasInit ? init : arr[0]; for (let i = hasInit ? 0 : 1; i < arr.length; i++) acc = cb(acc, arr[i], i, arr); return acc;
}

module.exports = { myReduce };
