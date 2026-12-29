function distributeCandies(candyType) {
  return Math.min(new Set(candyType).size, candyType.length / 2);
}

module.exports = { distributeCandies };
