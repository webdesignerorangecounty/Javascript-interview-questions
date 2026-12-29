function decodeString(s) {
  const st = [];
  let cur = '',
    k = 0;
  for (const c of s) {
    if (c >= '0' && c <= '9') k = k * 10 + Number(c);
    else if (c === '[') {
      st.push([cur, k]);
      cur = '';
      k = 0;
    } else if (c === ']') {
      const [prev, n] = st.pop();
      cur = prev + cur.repeat(n);
    } else cur += c;
  }
  return cur;
}

module.exports = { decodeString };
