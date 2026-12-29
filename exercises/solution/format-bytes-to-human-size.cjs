function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0)
    throw new RangeError('Expected nonnegative finite bytes');
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
  let n = bytes,
    i = 0;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i++;
  }
  return n.toFixed(i === 0 ? 0 : 1) + ' ' + units[i];
}

module.exports = { formatBytes };
