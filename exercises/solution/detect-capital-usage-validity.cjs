function detectCapitalUse(w) {
  return (
    w === w.toUpperCase() ||
    w === w.toLowerCase() ||
    (w[0] === w[0]?.toUpperCase() && w.slice(1) === w.slice(1).toLowerCase())
  );
}

module.exports = { detectCapitalUse };
