function validateStackSequences(pushed, popped) {
  const st = [];
  let j = 0;
  for (const x of pushed) {
    st.push(x);
    while (st.length && st[st.length - 1] === popped[j]) {
      st.pop();
      j++;
    }
  }
  return j === popped.length;
}

module.exports = { validateStackSequences };
