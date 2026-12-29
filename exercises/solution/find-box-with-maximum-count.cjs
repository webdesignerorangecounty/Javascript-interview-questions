function countBalls(low, high) {
  const m = new Map();
  let best = 0;
  for (let i = low; i <= high; i++) {
    let x = i,
      s = 0;
    while (x) {
      s += x % 10;
      x = Math.floor(x / 10);
    }
    const c = (m.get(s) || 0) + 1;
    m.set(s, c);
    best = Math.max(best, c);
  }
  return best;
}

module.exports = { countBalls };
