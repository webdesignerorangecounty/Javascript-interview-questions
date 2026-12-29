function sumOfLeftLeaves(root) {
  if (!root) return 0;
  let s = 0;
  if (root.left && !root.left.left && !root.left.right) s += root.left.val;
  return s + sumOfLeftLeaves(root.left) + sumOfLeftLeaves(root.right);
}

module.exports = { sumOfLeftLeaves };
