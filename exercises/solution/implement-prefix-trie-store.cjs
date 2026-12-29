function createTrie() {
  const root = {};
  return {
    insert(w) {
      let n = root;
      for (const c of w) {
        n[c] ||= {};
        n = n[c];
      }
      n.$ = true;
    },
    startsWith(p) {
      let n = root;
      for (const c of p) {
        if (!n[c]) return false;
        n = n[c];
      }
      return true;
    },
    has(w) {
      let n = root;
      for (const c of w) {
        if (!n[c]) return false;
        n = n[c];
      }
      return !!n.$;
    },
  };
}

module.exports = { createTrie };
