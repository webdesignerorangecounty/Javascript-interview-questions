function kidsWithCandies(candies, extra) {
  const max = Math.max(...candies);
  return candies.map((c) => c + extra >= max);
}

module.exports = { kidsWithCandies };
