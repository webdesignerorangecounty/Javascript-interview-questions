function pipeAsync(...fns) {
  return async (init) => {
    let acc = init;
    for (const fn of fns) acc = await fn(acc);
    return acc;
  };
}

module.exports = { pipeAsync };
