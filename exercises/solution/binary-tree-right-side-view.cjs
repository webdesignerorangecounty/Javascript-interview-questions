function rightSideView(root) {
  if (!root) return [];
  const q = [root],
    out = [];
  while (q.length) {
    const sz = q.length;
    for (let i = 0; i < sz; i++) {
      const n = q.shift();
      if (i === sz - 1) out.push(n.val);
      if (n.left) q.push(n.left);
      if (n.right) q.push(n.right);
    }
  }
  return out;
}

module.exports = { rightSideView };
