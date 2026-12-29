function wordFrequency(str) {
  const out = {};
  for (const w of String(str)
    .toLowerCase()
    .match(/[a-z0-9]+/g) || [])
    out[w] = (out[w] || 0) + 1;
  return out;
}

module.exports = { wordFrequency };
