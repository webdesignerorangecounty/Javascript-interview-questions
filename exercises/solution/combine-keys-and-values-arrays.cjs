function zipObject(keys, vals) {
  const out = {};
  keys.forEach((k, i) => {
    out[k] = vals[i] ?? null;
  });
  return out;
}

module.exports = { zipObject };
