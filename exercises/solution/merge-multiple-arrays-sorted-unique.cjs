function mergeUniqueSorted(...arrays) {
  return Array.from(new Set(arrays.flat())).sort((a, b) => a - b);
}

module.exports = { mergeUniqueSorted };
