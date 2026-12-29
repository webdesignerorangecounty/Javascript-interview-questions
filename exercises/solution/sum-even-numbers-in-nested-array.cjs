function sumNestedEvens(arr) {
  let s = 0;
  for (const x of arr)
    s += Array.isArray(x)
      ? sumNestedEvens(x)
      : typeof x === 'number' && x % 2 === 0
        ? x
        : 0;
  return s;
}

module.exports = { sumNestedEvens };
