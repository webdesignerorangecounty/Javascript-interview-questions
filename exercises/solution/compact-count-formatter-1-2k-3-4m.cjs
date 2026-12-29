function formatCompact(n) {
  if (n >= 1e6) return Number((n / 1e6).toFixed(1)) + 'M';
  if (n >= 1e3) return Number((n / 1e3).toFixed(1)) + 'K';
  return String(n);
}

module.exports = { formatCompact };
