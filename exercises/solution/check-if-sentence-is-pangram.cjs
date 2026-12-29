function checkIfPangram(s) {
  return new Set(s.toLowerCase().replace(/[^a-z]/g, '')).size === 26;
}

module.exports = { checkIfPangram };
