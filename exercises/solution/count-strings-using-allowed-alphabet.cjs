function countConsistentStrings(allowed, words) {
  const set = new Set(allowed);
  return words.filter((w) => [...w].every((c) => set.has(c))).length;
}

module.exports = { countConsistentStrings };
