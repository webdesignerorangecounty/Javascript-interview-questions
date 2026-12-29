function createMinStack() {
  const st = [],
    mins = [];
  return {
    push(v) {
      st.push(v);
      mins.push(mins.length ? Math.min(v, mins[mins.length - 1]) : v);
    },
    pop() {
      mins.pop();
      return st.pop();
    },
    min() {
      return mins[mins.length - 1];
    },
  };
}

module.exports = { createMinStack };
