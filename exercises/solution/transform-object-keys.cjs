function mapKeys(obj, fn) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[fn(v, k)] = v;
  return out;
}

module.exports = { mapKeys };
