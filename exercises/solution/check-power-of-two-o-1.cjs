function isPowerOfTwo(n) {
  if (!Number.isSafeInteger(n) || n <= 0) return false;
  const x = BigInt(n);
  return (x & (x - 1n)) === 0n;
}

module.exports = { isPowerOfTwo };
