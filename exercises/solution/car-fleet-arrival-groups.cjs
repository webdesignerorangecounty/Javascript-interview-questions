function carFleet(target, pos, speed) {
  const cars = pos
    .map((p, i) => [p, (target - p) / speed[i]])
    .sort((a, b) => b[0] - a[0]);
  let fleets = 0,
    slow = 0;
  for (const [, t] of cars)
    if (t > slow) {
      fleets++;
      slow = t;
    }
  return fleets;
}

module.exports = { carFleet };
