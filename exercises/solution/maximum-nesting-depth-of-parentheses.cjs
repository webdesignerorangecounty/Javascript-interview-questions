function maxDepthParens(s) {
  let d = 0,
    best = 0;
  for (const c of s) {
    if (c === '(') {
      d++;
      best = Math.max(best, d);
    } else if (c === ')') d--;
  }
  return best;
}

module.exports = { maxDepthParens };
