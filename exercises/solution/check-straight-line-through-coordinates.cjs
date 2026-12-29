function checkStraightLine(c) {
  const [x0, y0] = c[0],
    [x1, y1] = c[1];
  for (let i = 2; i < c.length; i++)
    if ((y1 - y0) * (c[i][0] - x0) !== (c[i][1] - y0) * (x1 - x0)) return false;
  return true;
}

module.exports = { checkStraightLine };
