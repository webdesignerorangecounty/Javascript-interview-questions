async function startTick(limit, ms) {
  return new Promise((resolve) => {
    const ticks = [];
    const id = setInterval(() => {
      ticks.push(ticks.length + 1);
      if (ticks.length >= limit) {
        clearInterval(id);
        resolve(ticks);
      }
    }, ms);
  });
}

module.exports = { startTick };
