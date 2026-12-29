function addBinary(a, b) {
  let i = a.length - 1,
    j = b.length - 1,
    carry = 0,
    res = '';
  while (i >= 0 || j >= 0 || carry) {
    const sum = (i >= 0 ? +a[i--] : 0) + (j >= 0 ? +b[j--] : 0) + carry;
    res = (sum % 2) + res;
    carry = Math.floor(sum / 2);
  }
  return res;
}

module.exports = { addBinary };
