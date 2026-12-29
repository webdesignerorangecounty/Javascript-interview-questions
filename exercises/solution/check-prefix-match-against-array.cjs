function startsWithAny(str, prefixes) {
  return prefixes.some((p) => str.startsWith(p));
}

module.exports = { startsWithAny };
