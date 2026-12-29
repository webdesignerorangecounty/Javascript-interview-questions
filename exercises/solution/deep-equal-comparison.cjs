function deepEqual(a, b) {
  const left = new WeakMap(),
    right = new WeakMap();
  function equal(x, y) {
    if (Object.is(x, y)) return true;
    if (!x || !y || typeof x !== 'object' || typeof y !== 'object') return false;
    if (
      Array.isArray(x) !== Array.isArray(y) ||
      Object.getPrototypeOf(x) !== Object.getPrototypeOf(y)
    )
      return false;
    if (x instanceof Date) return Object.is(x.getTime(), y.getTime());
    if (Array.isArray(x) && x.length !== y.length) return false;
    if (
      !Array.isArray(x) &&
      Object.getPrototypeOf(x) !== Object.prototype &&
      Object.getPrototypeOf(x) !== null
    )
      return false;
    if (left.has(x) || right.has(y)) return left.get(x) === y && right.get(y) === x;
    left.set(x, y);
    right.set(y, x);
    const kx = Object.keys(x),
      ky = Object.keys(y);
    return (
      kx.length === ky.length &&
      kx.every((k) => Object.hasOwn(y, k) && equal(x[k], y[k]))
    );
  }
  return equal(a, b);
}

module.exports = { deepEqual };
