function replaceDeep(node, fromVal, toVal) {
  if (node === fromVal) return toVal;
  if (!node || typeof node !== 'object') return node;
  if (Array.isArray(node)) return node.map((x) => replaceDeep(x, fromVal, toVal));
  const out = {};
  for (const [k, v] of Object.entries(node))
    out[k] = replaceDeep(v, fromVal, toVal);
  return out;
}

module.exports = { replaceDeep };
