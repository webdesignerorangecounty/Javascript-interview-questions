function maxNumberOfBalloons(text) {
  const c = {};
  for (const ch of text) c[ch] = (c[ch] || 0) + 1;
  return Math.min(
    c.b || 0,
    c.a || 0,
    Math.floor((c.l || 0) / 2),
    Math.floor((c.o || 0) / 2),
    c.n || 0
  );
}

module.exports = { maxNumberOfBalloons };
