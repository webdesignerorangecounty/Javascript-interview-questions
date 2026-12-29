function myFromEntries(iter) {
  const out = {}; for (const [k, v] of iter) out[k] = v; return out;
}

module.exports = { myFromEntries };
