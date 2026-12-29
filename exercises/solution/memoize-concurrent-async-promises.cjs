function memoizeAsync(fn) {
  const cache = new Map();
  return (...args) => {
    const k = JSON.stringify(args);
    if (!cache.has(k)) {
      const p = Promise.resolve()
        .then(() => fn(...args))
        .catch((e) => {
          cache.delete(k);
          throw e;
        });
      cache.set(k, p);
    }
    return cache.get(k);
  };
}

module.exports = { memoizeAsync };
