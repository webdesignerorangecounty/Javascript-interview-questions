function throttleTrailing(fn, ms) {
  let wait = false,
    queued = null;
  return function (...args) {
    if (!wait) {
      fn.apply(this, args);
      wait = true;
      const step = () => {
        if (queued) {
          const a = queued;
          queued = null;
          fn.apply(this, a);
          setTimeout(step, ms);
        } else wait = false;
      };
      setTimeout(step, ms);
    } else queued = args;
  };
}

module.exports = { throttleTrailing };
