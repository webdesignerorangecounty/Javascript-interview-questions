function nearestValidPoint(x, y, pts) {
  let best = Infinity,
    idx = -1;
  pts.forEach(([px, py], i) => {
    if (px === x || py === y) {
      const d = Math.abs(px - x) + Math.abs(py - y);
      if (d < best) {
        best = d;
        idx = i;
      }
    }
  });
  return idx;
}

module.exports = { nearestValidPoint };
