function countMatches(items, key, val) {
  const idx = { type: 0, color: 1, name: 2 }[key];
  return items.filter((x) => x[idx] === val).length;
}

module.exports = { countMatches };
