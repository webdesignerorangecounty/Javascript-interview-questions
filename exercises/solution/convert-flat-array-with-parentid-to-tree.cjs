function buildTree(nodes) {
  const map = {},
    roots = [];
  nodes.forEach((n) => {
    map[n.id] = { ...n, children: [] };
  });
  nodes.forEach((n) => {
    if (n.parentId == null) roots.push(map[n.id]);
    else map[n.parentId]?.children.push(map[n.id]);
  });
  return roots;
}

module.exports = { buildTree };
