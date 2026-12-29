function scoreOfParentheses(s) {
  const st = [0];
  for (const c of s) {
    if (c === '(') st.push(0);
    else {
      const v = st.pop();
      st[st.length - 1] += Math.max(2 * v, 1);
    }
  }
  return st[0];
}

module.exports = { scoreOfParentheses };
