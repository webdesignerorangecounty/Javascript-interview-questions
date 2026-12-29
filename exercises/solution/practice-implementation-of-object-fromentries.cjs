function myFromEntries(iter) {
  const out = {};
  for (const entry of iter) {
    if (
      entry === null ||
      (typeof entry !== 'object' && typeof entry !== 'function')
    )
      throw new TypeError('Expected an entry object');
    Object.defineProperty(out, entry[0], {
      value: entry[1],
      writable: true,
      enumerable: true,
      configurable: true,
    });
  }
  return out;
}

module.exports = { myFromEntries };
