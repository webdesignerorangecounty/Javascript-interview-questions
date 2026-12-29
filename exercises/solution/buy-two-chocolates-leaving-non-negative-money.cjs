function buyChoco(prices, money) {
  let m1 = Infinity,
    m2 = Infinity;
  for (const p of prices) {
    if (p < m1) {
      m2 = m1;
      m1 = p;
    } else if (p < m2) m2 = p;
  }
  return m1 + m2 <= money ? money - m1 - m2 : money;
}

module.exports = { buyChoco };
