function camelize(str) {
  return String(str)
    .trim()
    .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ''));
}

module.exports = { camelize };
