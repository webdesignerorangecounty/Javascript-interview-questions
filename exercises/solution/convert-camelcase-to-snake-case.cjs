function toSnakeCase(str) {
  return String(str)
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .toLowerCase();
}

module.exports = { toSnakeCase };
