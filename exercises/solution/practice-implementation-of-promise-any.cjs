async function myPromiseAny(promises) {
  return new Promise((resolve, reject) => {
    const list = Array.from(promises);
    if (!list.length) return reject(new AggregateError([], 'All rejected'));
    const errs = [];
    let failed = 0;
    list.forEach((p, i) =>
      Promise.resolve(p).then(resolve, (e) => {
        errs[i] = e;
        failed++;
        if (failed === list.length)
          reject(new AggregateError(errs, 'All rejected'));
      })
    );
  });
}

module.exports = { myPromiseAny };
