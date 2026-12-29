function sortByBits(arr) {
  const bits = (n) => {
    let c = 0;
    while (n) {
      c += n & 1;
      n >>>= 1;
    }
    return c;
  };
  return [...arr].sort((a, b) => bits(a) - bits(b) || a - b);
}

module.exports = { sortByBits };
