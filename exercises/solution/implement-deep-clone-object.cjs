function deepClone(value) {
  const seen = new WeakMap();
  function visit(v) {
    if (v === null || typeof v !== 'object') return v;
    if (seen.has(v)) return seen.get(v);
    if (v instanceof Date) {
      const date = new Date(v.getTime());
      seen.set(v, date);
      return date;
    }
    const out = Array.isArray(v)
      ? new Array(v.length)
      : Object.create(Object.getPrototypeOf(v));
    seen.set(v, out);
    for (const key of Object.keys(v))
      Object.defineProperty(out, key, {
        value: visit(v[key]),
        enumerable: true,
        writable: true,
        configurable: true,
      });
    return out;
  }
  return visit(value);
}

module.exports = { deepClone };
