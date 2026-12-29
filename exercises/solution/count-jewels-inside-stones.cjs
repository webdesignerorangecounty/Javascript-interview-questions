function numJewelsInStones(jewels, stones) {
  const s = new Set(jewels);
  let c = 0;
  for (const ch of stones) if (s.has(ch)) c++;
  return c;
}

module.exports = { numJewelsInStones };
