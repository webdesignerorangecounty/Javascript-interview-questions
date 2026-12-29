function invertFlags(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj))
    out[k] = typeof v === 'boolean' ? !v : v;
  return out;
}

module.exports = { invertFlags };
