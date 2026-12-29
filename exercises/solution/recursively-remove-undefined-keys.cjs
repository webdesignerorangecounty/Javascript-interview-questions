function stripUndefinedDeep(obj) {
  if (Array.isArray(obj)) return obj.map(stripUndefinedDeep);
  if (!obj || typeof obj !== 'object') return obj;
  const out = {};
  for (const [k, v] of Object.entries(obj))
    if (v !== undefined) out[k] = stripUndefinedDeep(v);
  return out;
}

module.exports = { stripUndefinedDeep };
