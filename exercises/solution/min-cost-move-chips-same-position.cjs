function minCostToMoveChips(pos) {
  let odd = 0,
    even = 0;
  for (const p of pos)
    if (p % 2) odd++;
    else even++;
  return Math.min(odd, even);
}

module.exports = { minCostToMoveChips };
