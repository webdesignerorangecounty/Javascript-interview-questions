async function myAllSettled(promises) {
  return Promise.all(
    Array.from(promises).map((p) =>
      Promise.resolve(p).then(
        (value) => ({ status: 'fulfilled', value }),
        (reason) => ({ status: 'rejected', reason })
      )
    )
  );
}

module.exports = { myAllSettled };
