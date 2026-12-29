function countdownFrom(n) {
  let cur = n;
  return () => (cur > 0 ? cur-- : 0);
}

module.exports = { countdownFrom };
