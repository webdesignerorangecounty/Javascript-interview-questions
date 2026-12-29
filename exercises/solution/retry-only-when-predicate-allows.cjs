function retryIf(fn, shouldRetry, max) {
  return (async () => {
    for (let i = 0; ; i++) {
      try {
        return await fn();
      } catch (e) {
        if (i >= max || !shouldRetry(e)) throw e;
      }
    }
  })();
}

module.exports = { retryIf };
