function commonChars(words) {
  let base = [...words[0]];
  for (let i = 1; i < words.length; i++) {
    const pool = [...words[i]],
      next = [];
    for (const ch of base) {
      const idx = pool.indexOf(ch);
      if (idx !== -1) {
        next.push(ch);
        pool.splice(idx, 1);
      }
    }
    base = next;
  }
  return base;
}

module.exports = { commonChars };
