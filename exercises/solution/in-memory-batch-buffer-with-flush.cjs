function createBatcher(size) {
  let buf = [],
    flushed = [];
  return {
    push(x) {
      buf.push(x);
      if (buf.length >= size) {
        flushed.push(buf);
        buf = [];
      }
    },
    flush() {
      if (buf.length) {
        flushed.push(buf);
        buf = [];
      }
      return flushed;
    },
  };
}

module.exports = { createBatcher };
