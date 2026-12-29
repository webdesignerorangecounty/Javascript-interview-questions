function countAllKeys(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return 0;
  let c = 0;
  for (const [k, v] of Object.entries(obj)) c += 1 + countAllKeys(v);
  return c;
}

module.exports = { countAllKeys };
