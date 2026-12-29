function canMakeAP(arr) {
  const s = [...arr].sort((a, b) => a - b),
    d = s[1] - s[0];
  for (let i = 2; i < s.length; i++) if (s[i] - s[i - 1] !== d) return false;
  return true;
}

module.exports = { canMakeAP };
