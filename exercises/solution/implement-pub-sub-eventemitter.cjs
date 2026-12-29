function createEmitter() {
  const map = new Map();
  function on(event, cb) {
    if (!map.has(event)) map.set(event, new Set());
    map.get(event).add(cb);
    return () => off(event, cb);
  }
  function off(event, cb) {
    map.get(event)?.delete(cb);
  }
  function once(event, cb) {
    const wrapper = (...args) => {
      off(event, wrapper);
      cb(...args);
    };
    on(event, wrapper);
  }
  function emit(event, ...args) {
    const listeners = Array.from(map.get(event) || []);
    listeners.forEach((cb) => cb(...args));
  }
  return { on, off, once, emit };
}
module.exports = { createEmitter };
