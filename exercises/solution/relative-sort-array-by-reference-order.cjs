function relativeSortArray(a1, a2) {
  const rank = new Map(a2.map((v, i) => [v, i]));
  return [...a1].sort((a, b) => {
    const ra = rank.has(a) ? rank.get(a) : Infinity,
      rb = rank.has(b) ? rank.get(b) : Infinity;
    return ra !== rb ? ra - rb : a - b;
  });
}

module.exports = { relativeSortArray };
