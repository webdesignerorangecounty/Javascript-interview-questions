function vowelStrings(words, l, r) {
  const v = new Set('aeiou');
  let c = 0;
  for (let i = l; i <= r; i++) {
    const w = words[i];
    if (v.has(w[0]) && v.has(w[w.length - 1])) c++;
  }
  return c;
}

module.exports = { vowelStrings };
