function prefixKeys(obj, prefix) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[prefix + k] = v;
  return out;
}

module.exports = { prefixKeys };
