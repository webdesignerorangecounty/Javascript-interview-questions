function minimumAbsDifference(arr) {
  const s = [...arr].sort((a, b) => a - b);
  let min = Infinity,
    out = [];
  for (let i = 1; i < s.length; i++) {
    const d = s[i] - s[i - 1];
    if (d < min) {
      min = d;
      out = [[s[i - 1], s[i]]];
    } else if (d === min) out.push([s[i - 1], s[i]]);
  }
  return out;
}

module.exports = { minimumAbsDifference };
