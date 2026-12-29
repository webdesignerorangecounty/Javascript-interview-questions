function sumTreeVals(root) {
  if (!root) return 0;
  return root.val + sumTreeVals(root.left) + sumTreeVals(root.right);
}

module.exports = { sumTreeVals };
