function compareSemver(a, b) {
  const pa = a.split('.').map(Number), pb = b.split('.').map(Number); for (let i = 0; i < Math.max(pa.length, pb.length); i++) { const d = (pa[i]||0) - (pb[i]||0); if (d !== 0) return d > 0 ? 1 : -1; } return 0;
}

module.exports = { compareSemver };
