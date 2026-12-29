function myPromiseAll(promises) {
  return new Promise((resolve, reject) => {
    const items = Array.from(promises);
    if (items.length === 0) return resolve([]);
    const results = new Array(items.length);
    let completed = 0;
    items.forEach((p, index) => {
      Promise.resolve(p)
        .then((val) => {
          results[index] = val;
          completed += 1;
          if (completed === items.length) resolve(results);
        })
        .catch(reject);
    });
  });
}

module.exports = { myPromiseAll };
