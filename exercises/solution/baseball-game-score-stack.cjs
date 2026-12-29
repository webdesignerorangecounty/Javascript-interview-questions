function calPoints(ops) {
  const st = [];
  for (const o of ops) {
    if (o === '+') st.push(st[st.length - 1] + st[st.length - 2]);
    else if (o === 'D') st.push(st[st.length - 1] * 2);
    else if (o === 'C') st.pop();
    else st.push(Number(o));
  }
  return st.reduce((a, b) => a + b, 0);
}

module.exports = { calPoints };
