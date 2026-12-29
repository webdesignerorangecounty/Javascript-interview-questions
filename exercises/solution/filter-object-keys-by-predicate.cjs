function filterObject(obj, pred) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) if (pred(v, k)) out[k] = v;
  return out;
}

module.exports = { filterObject };
