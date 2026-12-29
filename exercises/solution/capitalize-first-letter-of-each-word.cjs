function capitalizeWords(str) {
  return String(str)
    .split(/\s+/)
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : ''))
    .join(' ')
    .trim();
}

module.exports = { capitalizeWords };
