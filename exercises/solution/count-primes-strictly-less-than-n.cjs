function countPrimes(n) {
  if (n < 3) return 0;
  const isP = new Uint8Array(n).fill(1);
  isP[0] = isP[1] = 0;
  for (let i = 2; i * i < n; i++)
    if (isP[i]) for (let j = i * i; j < n; j += i) isP[j] = 0;
  let c = 0;
  for (let i = 2; i < n; i++) c += isP[i];
  return c;
}

module.exports = { countPrimes };
