function asteroidCollision(asts) {
  const st = [];
  for (const a of asts) {
    let alive = true;
    while (alive && a < 0 && st.length && st[st.length - 1] > 0) {
      if (st[st.length - 1] < -a) st.pop();
      else if (st[st.length - 1] === -a) {
        st.pop();
        alive = false;
      } else alive = false;
    }
    if (alive) st.push(a);
  }
  return st;
}

module.exports = { asteroidCollision };
