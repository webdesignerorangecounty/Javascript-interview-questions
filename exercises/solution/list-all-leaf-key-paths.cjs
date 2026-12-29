function listPaths(obj, prefix = '') {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj))
    return prefix ? [prefix] : [];
  const out = [];
  for (const [k, v] of Object.entries(obj))
    out.push(...listPaths(v, prefix ? prefix + '.' + k : k));
  return out;
}

module.exports = { listPaths };
