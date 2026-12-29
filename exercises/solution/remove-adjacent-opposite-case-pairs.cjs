function makeGood(s) {
  const st = [];
  for (const c of s) {
    const top = st[st.length - 1];
    if (top && top !== c && top.toLowerCase() === c.toLowerCase()) st.pop();
    else st.push(c);
  }
  return st.join('');
}

module.exports = { makeGood };
