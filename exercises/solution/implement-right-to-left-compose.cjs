function compose(...fns) {
  return (val) => fns.reduceRight((acc, fn) => fn(acc), val);
}

module.exports = { compose };
