function isValidBrackets(s) {
  const st = [],
    m = { ')': '(', ']': '[', '}': '{' };
  for (const c of s) {
    if (c === '(' || c === '[' || c === '{') st.push(c);
    else if (st.pop() !== m[c]) return false;
  }
  return st.length === 0;
}

module.exports = { isValidBrackets };
