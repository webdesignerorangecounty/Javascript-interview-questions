function splitBy(str, sep) {
  if (sep === '') return [...str];
  const out = [];
  let idx = 0;
  while (true) {
    const found = str.indexOf(sep, idx);
    if (found === -1) {
      out.push(str.slice(idx));
      break;
    }
    out.push(str.slice(idx, found));
    idx = found + sep.length;
  }
  return out;
}

module.exports = { splitBy };
