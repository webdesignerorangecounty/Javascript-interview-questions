function createRingBuffer(cap) {
  const buf = [];
  return {
    write(v) {
      if (buf.length >= cap) buf.shift();
      buf.push(v);
    },
    items: () => [...buf],
  };
}

module.exports = { createRingBuffer };
