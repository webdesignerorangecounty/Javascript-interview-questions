function flattenObject(obj, prefix = '') {
  const res = {};
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? prefix + '.' + k : k;
    if (v && typeof v === 'object' && !Array.isArray(v))
      Object.assign(res, flattenObject(v, path));
    else res[path] = v;
  }
  return res;
}

module.exports = { flattenObject };
