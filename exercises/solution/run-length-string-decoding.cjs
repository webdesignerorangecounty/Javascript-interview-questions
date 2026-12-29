function rleDecode(str) {
  return String(str).replace(/([a-zA-Z])(\d+)/g, (_, c, n) => c.repeat(Number(n)));
}

module.exports = { rleDecode };
