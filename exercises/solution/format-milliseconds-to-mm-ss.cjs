function formatMs(ms) {
  const tot = Math.floor(ms / 1000);
  const m = String(Math.floor(tot / 60)).padStart(2, '0');
  const s = String(tot % 60).padStart(2, '0');
  return m + ':' + s;
}

module.exports = { formatMs };
