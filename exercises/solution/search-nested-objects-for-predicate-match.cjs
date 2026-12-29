function findDeep(obj, pred) {
  if (pred(obj)) return obj;
  if (!obj || typeof obj !== 'object') return null;
  const vals = Array.isArray(obj) ? obj : Object.values(obj);
  for (const v of vals) {
    const found = findDeep(v, pred);
    if (found !== null) return found;
  }
  return null;
}

module.exports = { findDeep };
