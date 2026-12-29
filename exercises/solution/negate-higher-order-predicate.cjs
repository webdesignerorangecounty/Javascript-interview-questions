function negate(pred) {
  return function (...args) {
    return !pred.apply(this, args);
  };
}

module.exports = { negate };
