function pipe(...fns) {
  return (val) => fns.reduce((acc, fn) => fn(acc), val);
}

module.exports = { pipe };
