function repeatStr(s, count) {
  let out = '';
  for (let i = 0; i < count; i++) out += s;
  return out;
}

module.exports = { repeatStr };
