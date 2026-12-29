function invertObject(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[String(v)] = k;
  return out;
}

module.exports = { invertObject };
