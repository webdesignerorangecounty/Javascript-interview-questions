function minEatingSpeed(piles, h) {
  let l = 1,
    r = Math.max(...piles);
  while (l < r) {
    const m = (l + r) >> 1;
    let hrs = 0;
    for (const p of piles) hrs += Math.ceil(p / m);
    if (hrs <= h) r = m;
    else l = m + 1;
  }
  return l;
}

module.exports = { minEatingSpeed };
