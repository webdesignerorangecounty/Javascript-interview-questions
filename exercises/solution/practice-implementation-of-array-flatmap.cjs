function myFlatMap(arr, fn) {
  const out = [];
  for (let i = 0; i < arr.length; i++) {
    const r = fn(arr[i], i, arr);
    if (Array.isArray(r)) out.push(...r);
    else out.push(r);
  }
  return out;
}

module.exports = { myFlatMap };
