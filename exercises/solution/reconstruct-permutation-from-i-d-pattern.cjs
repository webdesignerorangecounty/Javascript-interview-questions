function diStringMatch(s) {
  let l = 0,
    r = s.length,
    out = [];
  for (const c of s) out.push(c === 'I' ? l++ : r--);
  out.push(l);
  return out;
}

module.exports = { diStringMatch };
