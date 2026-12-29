function totalFruit(fruits) {
  const map = new Map();
  let l = 0,
    best = 0;
  for (let r = 0; r < fruits.length; r++) {
    map.set(fruits[r], (map.get(fruits[r]) || 0) + 1);
    while (map.size > 2) {
      const v = fruits[l++];
      map.set(v, map.get(v) - 1);
      if (!map.get(v)) map.delete(v);
    }
    best = Math.max(best, r - l + 1);
  }
  return best;
}

module.exports = { totalFruit };
