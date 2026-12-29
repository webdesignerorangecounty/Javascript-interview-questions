function debouncePromise(fn, ms) {
  let timer,
    waiters = [];
  return (...args) =>
    new Promise((resolve, reject) => {
      clearTimeout(timer);
      waiters.push({ resolve, reject });
      timer = setTimeout(async () => {
        const cur = waiters;
        waiters = [];
        try {
          const v = await fn(...args);
          cur.forEach((w) => w.resolve(v));
        } catch (e) {
          cur.forEach((w) => w.reject(e));
        }
      }, ms);
    });
}

module.exports = { debouncePromise };
