function nextGreaterElement(sub, nums) {
  const map = new Map(),
    st = [];
  for (const n of nums) {
    while (st.length && st[st.length - 1] < n) map.set(st.pop(), n);
    st.push(n);
  }
  return sub.map((x) => map.get(x) ?? -1);
}

module.exports = { nextGreaterElement };
