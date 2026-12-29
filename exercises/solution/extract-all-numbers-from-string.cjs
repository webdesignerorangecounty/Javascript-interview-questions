function extractNumbers(str) {
  return (String(str).match(/-?\d+/g) || []).map(Number);
}

module.exports = { extractNumbers };
