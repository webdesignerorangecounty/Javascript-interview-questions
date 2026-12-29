function isValidIndianMobile(phone) {
  const digits = String(phone)
    .replace(/[^\d]/g, '')
    .replace(/^91(?=[6-9]\d{9}$)/, '')
    .replace(/^0(?=[6-9]\d{9}$)/, '');
  return /^[6-9]\d{9}$/.test(digits);
}

module.exports = { isValidIndianMobile };
