function collectKey(obj, targetKey) {
  const out = [];
  function walk(x) {
    if (!x || typeof x !== 'object') return;
    if (Array.isArray(x)) return x.forEach(walk);
    for (const [k, v] of Object.entries(x)) {
      if (k === targetKey) out.push(v);
      walk(v);
    }
  }
  walk(obj);
  return out;
}

module.exports = { collectKey };
