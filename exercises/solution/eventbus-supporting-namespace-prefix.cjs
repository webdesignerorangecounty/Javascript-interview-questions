function createBus() {
  const subs = [];
  return {
    on: (p, cb) => subs.push({ p, cb }),
    emit: (ev, data) =>
      subs.forEach((s) => {
        if (s.p === ev || (s.p.endsWith('*') && ev.startsWith(s.p.slice(0, -1))))
          s.cb(ev, data);
      }),
  };
}

module.exports = { createBus };
