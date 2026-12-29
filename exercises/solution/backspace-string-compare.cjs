function backspaceCompare(s, t) {
  const build = (x) => {
    const st = [];
    for (const c of x)
      if (c === '#') st.pop();
      else st.push(c);
    return st.join('');
  };
  return build(s) === build(t);
}

module.exports = { backspaceCompare };
