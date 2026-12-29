function findWordsRow(words) {
  const rows = [new Set('qwertyuiop'), new Set('asdfghjkl'), new Set('zxcvbnm')];
  return words.filter((w) => {
    const ls = [...w.toLowerCase()];
    return rows.some((r) => ls.every((c) => r.has(c)));
  });
}

module.exports = { findWordsRow };
