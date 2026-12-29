function symDiff(a, b) {
  const sa = new Set(a),
    sb = new Set(b);
  return [...a.filter((x) => !sb.has(x)), ...b.filter((x) => !sa.has(x))];
}

module.exports = { symDiff };
