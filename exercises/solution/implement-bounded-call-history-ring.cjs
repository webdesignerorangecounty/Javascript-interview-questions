function createHistory(cap) {
  const arr = [];
  return {
    log(x) {
      arr.push(x);
      if (arr.length > cap) arr.shift();
    },
    recent: () => [...arr],
  };
}

module.exports = { createHistory };
