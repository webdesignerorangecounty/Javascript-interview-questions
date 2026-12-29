function minTimeToVisitAllPoints(pts) {
  let t = 0;
  for (let i = 1; i < pts.length; i++)
    t += Math.max(
      Math.abs(pts[i][0] - pts[i - 1][0]),
      Math.abs(pts[i][1] - pts[i - 1][1])
    );
  return t;
}

module.exports = { minTimeToVisitAllPoints };
