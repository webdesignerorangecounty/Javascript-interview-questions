function longestWord(str) {
  const words = String(str).match(/[a-zA-Z0-9]+/g) || [];
  return words.reduce((best, w) => (w.length > best.length ? w : best), '');
}

module.exports = { longestWord };
