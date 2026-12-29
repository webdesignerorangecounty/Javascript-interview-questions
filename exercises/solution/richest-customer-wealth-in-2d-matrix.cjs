function maximumWealth(accounts) {
  return Math.max(0, ...accounts.map((r) => r.reduce((a, b) => a + b, 0)));
}

module.exports = { maximumWealth };
