function createMinPQ() {
  const h = [];
  return {
    push(v) {
      h.push(v);
      let i = h.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (h[p] <= h[i]) break;
        [h[p], h[i]] = [h[i], h[p]];
        i = p;
      }
    },
    pop() {
      if (!h.length) return null;
      const top = h[0],
        last = h.pop();
      if (h.length) {
        h[0] = last;
        let i = 0;
        while (true) {
          let l = 2 * i + 1,
            r = 2 * i + 2,
            s = i;
          if (l < h.length && h[l] < h[s]) s = l;
          if (r < h.length && h[r] < h[s]) s = r;
          if (s === i) break;
          [h[i], h[s]] = [h[s], h[i]];
          i = s;
        }
      }
      return top;
    },
    size: () => h.length,
  };
}

module.exports = { createMinPQ };
