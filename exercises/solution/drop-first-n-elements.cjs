function drop(arr, n = 1) {
  return arr.slice(Math.max(0, n));
}

module.exports = { drop };
