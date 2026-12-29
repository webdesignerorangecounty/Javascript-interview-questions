function isValidIPv4(ip) {
  const parts = String(ip).split('.');
  if (parts.length !== 4) return false;
  return parts.every((p) => /^(0|[1-9]\d*)$/.test(p) && Number(p) <= 255);
}

module.exports = { isValidIPv4 };
