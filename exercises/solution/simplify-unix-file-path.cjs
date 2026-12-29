function simplifyPath(path) {
  const st = [];
  for (const p of path.split('/')) {
    if (p === '..') st.pop();
    else if (p && p !== '.') st.push(p);
  }
  return '/' + st.join('/');
}

module.exports = { simplifyPath };
