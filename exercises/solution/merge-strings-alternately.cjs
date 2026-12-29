function mergeAlternately(w1, w2) {
  let out = '',
    n = Math.max(w1.length, w2.length);
  for (let i = 0; i < n; i++) {
    if (i < w1.length) out += w1[i];
    if (i < w2.length) out += w2[i];
  }
  return out;
}

module.exports = { mergeAlternately };
