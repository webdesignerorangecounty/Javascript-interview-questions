function rgbToHex(r, g, b) {
  const toH = (n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
  return '#' + toH(r) + toH(g) + toH(b);
}

module.exports = { rgbToHex };
