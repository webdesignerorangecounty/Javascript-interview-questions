function diameterOfTree(root) {
  let best = 0;
  function h(n) {
    if (!n) return 0;
    const l = h(n.left),
      r = h(n.right);
    best = Math.max(best, l + r);
    return 1 + Math.max(l, r);
  }
  h(root);
  return best;
}

module.exports = { diameterOfTree };
