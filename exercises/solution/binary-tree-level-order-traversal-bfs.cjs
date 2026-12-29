function levelOrder(root) {
  if (!root) return [];
  const q = [root],
    out = [];
  while (q.length) {
    const sz = q.length,
      lvl = [];
    for (let i = 0; i < sz; i++) {
      const n = q.shift();
      lvl.push(n.val);
      if (n.left) q.push(n.left);
      if (n.right) q.push(n.right);
    }
    out.push(lvl);
  }
  return out;
}

module.exports = { levelOrder };
