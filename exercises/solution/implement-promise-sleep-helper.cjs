async function sleep(ms) {
  return new Promise((r) => setTimeout(() => r(ms), ms));
}

module.exports = { sleep };
