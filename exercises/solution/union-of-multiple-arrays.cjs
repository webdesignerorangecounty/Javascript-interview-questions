function union(...arrays) {
  return Array.from(new Set(arrays.flat()));
}

module.exports = { union };
