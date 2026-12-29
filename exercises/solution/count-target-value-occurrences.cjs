function countVal(arr, target) {
  return arr.reduce((c, x) => c + (Object.is(x, target) ? 1 : 0), 0);
}

module.exports = { countVal };
