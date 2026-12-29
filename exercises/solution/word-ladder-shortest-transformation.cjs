function ladderLength(begin, end, wordList) {
  const set = new Set(wordList);
  if (!set.has(end)) return 0;
  const q = [[begin, 1]];
  while (q.length) {
    const [w, steps] = q.shift();
    if (w === end) return steps;
    for (let i = 0; i < w.length; i++)
      for (let c = 97; c <= 122; c++) {
        const nw = w.slice(0, i) + String.fromCharCode(c) + w.slice(i + 1);
        if (set.has(nw)) {
          set.delete(nw);
          q.push([nw, steps + 1]);
        }
      }
  }
  return 0;
}

module.exports = { ladderLength };
