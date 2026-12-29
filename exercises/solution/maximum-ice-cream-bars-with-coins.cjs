function maxIceCream(costs, coins) {
  const s = [...costs].sort((a, b) => a - b);
  let c = 0;
  for (const p of s) {
    if (coins < p) break;
    coins -= p;
    c++;
  }
  return c;
}

module.exports = { maxIceCream };
