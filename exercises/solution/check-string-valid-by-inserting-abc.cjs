function isValidAbc(s) {
  const st = [];
  for (const c of s) {
    st.push(c);
    if (st.length >= 3 && st.slice(-3).join('') === 'abc') {
      st.pop();
      st.pop();
      st.pop();
    }
  }
  return st.length === 0;
}

module.exports = { isValidAbc };
