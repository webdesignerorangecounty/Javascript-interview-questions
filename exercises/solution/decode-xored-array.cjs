function decodeXor(enc, first) {
  const res = [first];
  for (const x of enc) res.push(res[res.length - 1] ^ x);
  return res;
}

module.exports = { decodeXor };
