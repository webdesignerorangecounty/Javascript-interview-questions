function diffObjects(prev, next) {
  const keys = new Set([...Object.keys(prev), ...Object.keys(next)]);
  const diff = {};
  for (const k of keys) if (prev[k] !== next[k]) diff[k] = next[k];
  return diff;
}

module.exports = { diffObjects };
