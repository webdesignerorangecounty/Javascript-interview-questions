function countSubstr(str, sub) {
  if (!sub) return 0;
  let c = 0,
    i = 0;
  while ((i = str.indexOf(sub, i)) !== -1) {
    c++;
    i += sub.length;
  }
  return c;
}

module.exports = { countSubstr };
