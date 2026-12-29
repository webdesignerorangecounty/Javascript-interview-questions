function fromArray(arr) {
  return {
    map(fn) {
      return fromArray(arr.map(fn));
    },
    filter(pred) {
      return fromArray(arr.filter(pred));
    },
    subscribe(cb) {
      arr.forEach(cb);
    },
  };
}

module.exports = { fromArray };
