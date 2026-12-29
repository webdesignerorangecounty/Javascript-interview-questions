function maxProductTwo(nums) {
  let m1 = 0,
    m2 = 0;
  for (const n of nums) {
    if (n > m1) {
      m2 = m1;
      m1 = n;
    } else if (n > m2) m2 = n;
  }
  return (m1 - 1) * (m2 - 1);
}

module.exports = { maxProductTwo };
