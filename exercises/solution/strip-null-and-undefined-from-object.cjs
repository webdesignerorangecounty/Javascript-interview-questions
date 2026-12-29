function cleanObject(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj))
    if (v !== null && v !== undefined) out[k] = v;
  return out;
}

module.exports = { cleanObject };
