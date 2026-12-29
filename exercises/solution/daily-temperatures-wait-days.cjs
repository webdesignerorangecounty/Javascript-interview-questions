function dailyTemperatures(temps) {
  const res = new Array(temps.length).fill(0),
    st = [];
  for (let i = 0; i < temps.length; i++) {
    while (st.length && temps[i] > temps[st[st.length - 1]]) {
      const idx = st.pop();
      res[idx] = i - idx;
    }
    st.push(i);
  }
  return res;
}

module.exports = { dailyTemperatures };
