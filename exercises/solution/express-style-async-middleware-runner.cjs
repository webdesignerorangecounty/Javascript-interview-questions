async function runMiddlewares(ctx, mws) {
  let index = -1;
  async function dispatch(i) {
    if (i <= index) throw new Error('next called twice');
    index = i;
    const fn = mws[i];
    if (!fn) return ctx;
    await fn(ctx, () => dispatch(i + 1));
    return ctx;
  }
  return dispatch(0);
}

module.exports = { runMiddlewares };
