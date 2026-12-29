function destCity(paths) {
  const from = new Set(paths.map((p) => p[0]));
  for (const [, to] of paths) if (!from.has(to)) return to;
  return '';
}

module.exports = { destCity };
