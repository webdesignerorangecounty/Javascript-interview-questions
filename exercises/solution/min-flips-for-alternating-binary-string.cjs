function minOperationsAlt(s) {
  let f0 = 0;
  for (let i = 0; i < s.length; i++) if (Number(s[i]) !== i % 2) f0++;
  return Math.min(f0, s.length - f0);
}

module.exports = { minOperationsAlt };
