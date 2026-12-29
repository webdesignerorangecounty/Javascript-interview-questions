function myMap(arr, cb) {
  const out = []; for (let i = 0; i < arr.length; i++) out.push(cb(arr[i], i, arr)); return out;
}

module.exports = { myMap };
