function checkIfDoubleExist(arr) {
  const seen = new Set();
  for (const x of arr) {
    if (seen.has(x * 2) || (x % 2 === 0 && seen.has(x / 2))) return true;
    seen.add(x);
  }
  return false;
}

module.exports = { checkIfDoubleExist };
