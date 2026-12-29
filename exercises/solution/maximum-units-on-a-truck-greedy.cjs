function maximumUnits(boxTypes, truckSize) {
  const s = [...boxTypes].sort((a, b) => b[1] - a[1]);
  let units = 0,
    rem = truckSize;
  for (const [b, u] of s) {
    const take = Math.min(b, rem);
    units += take * u;
    rem -= take;
    if (!rem) break;
  }
  return units;
}

module.exports = { maximumUnits };
