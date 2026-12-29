function removeKdigits(num, k) {
  const st = [];
  for (const d of num) {
    while (k > 0 && st.length && st[st.length - 1] > d) {
      st.pop();
      k--;
    }
    st.push(d);
  }
  while (k-- > 0) st.pop();
  return st.join('').replace(/^0+/, '') || '0';
}

module.exports = { removeKdigits };
