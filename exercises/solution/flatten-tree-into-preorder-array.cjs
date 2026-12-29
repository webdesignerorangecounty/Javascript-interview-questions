function flattenTree(roots) {
  const out = [];
  function walk(list) {
    for (const n of list) {
      out.push(n.id);
      if (n.children?.length) walk(n.children);
    }
  }
  walk(roots);
  return out;
}

module.exports = { flattenTree };
