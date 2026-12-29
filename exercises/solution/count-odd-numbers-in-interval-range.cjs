function countOdds(low, high) {
  return Math.floor((high + 1) / 2) - Math.floor(low / 2);
}

module.exports = { countOdds };
