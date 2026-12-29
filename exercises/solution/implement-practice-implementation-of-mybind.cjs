function myBind(fn, ctx, ...preset) {
  return (...later) => fn.apply(ctx, [...preset, ...later]);
}

module.exports = { myBind };
