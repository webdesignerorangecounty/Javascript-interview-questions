function formatInr(num) {
  return '₹' + new Intl.NumberFormat('en-IN').format(num);
}

module.exports = { formatInr };
