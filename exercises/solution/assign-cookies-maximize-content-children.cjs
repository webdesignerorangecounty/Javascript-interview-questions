function findContentChildren(g, s) {
  const sg = [...g].sort((a, b) => a - b),
    ss = [...s].sort((a, b) => a - b);
  let i = 0,
    j = 0;
  while (i < sg.length && j < ss.length) {
    if (ss[j] >= sg[i]) i++;
    j++;
  }
  return i;
}

module.exports = { findContentChildren };
