function createPubSub() {
  const map = {};
  return {
    sub(ev, fn) {
      (map[ev] ||= new Set()).add(fn);
      return () => map[ev].delete(fn);
    },
    pub(ev, v) {
      (map[ev] || []).forEach((fn) => fn(v));
    },
  };
}

module.exports = { createPubSub };
