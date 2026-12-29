function createContainer() {
  const regs = new Map(),
    inst = new Map();
  return {
    register: (k, fn) => regs.set(k, fn),
    resolve(k) {
      if (!inst.has(k)) {
        const fn = regs.get(k);
        if (!fn) throw new Error('Missing ' + k);
        inst.set(k, fn(this));
      }
      return inst.get(k);
    },
  };
}

module.exports = { createContainer };
