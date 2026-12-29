function removeAdjDups(s) {
  const st = [];
  for (const c of s) {
    if (st[st.length - 1] === c) st.pop();
    else st.push(c);
  }
  return st.join('');
}

module.exports = { removeAdjDups };
