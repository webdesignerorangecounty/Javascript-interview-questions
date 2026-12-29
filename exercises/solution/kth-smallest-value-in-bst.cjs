function kthSmallestBST(root, k) {
  const st = [];
  let cur = root;
  while (cur || st.length) {
    while (cur) {
      st.push(cur);
      cur = cur.left;
    }
    cur = st.pop();
    if (--k === 0) return cur.val;
    cur = cur.right;
  }
  return null;
}

module.exports = { kthSmallestBST };
