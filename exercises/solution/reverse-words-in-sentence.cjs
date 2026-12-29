function reverseWords(str) {
  return String(str).trim().split(/\s+/).filter(Boolean).reverse().join(' ');
}

module.exports = { reverseWords };
