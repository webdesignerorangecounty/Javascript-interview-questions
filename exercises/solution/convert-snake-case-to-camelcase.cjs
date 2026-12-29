function toCamelCase(str) {
  return String(str).replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
}

module.exports = { toCamelCase };
