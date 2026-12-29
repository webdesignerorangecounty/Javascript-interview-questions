function partial(fn, ...bound) {
  return function (...rest) {
    return fn.apply(this, [...bound, ...rest]);
  };
}

module.exports = { partial };
