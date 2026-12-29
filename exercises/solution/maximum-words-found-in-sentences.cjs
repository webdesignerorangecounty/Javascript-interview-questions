function mostWordsFound(sentences) {
  return Math.max(0, ...sentences.map((s) => s.trim().split(/\s+/).length));
}

module.exports = { mostWordsFound };
