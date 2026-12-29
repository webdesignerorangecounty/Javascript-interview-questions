function numRescueBoats(people, limit) {
  const s = [...people].sort((a, b) => a - b);
  let l = 0,
    r = s.length - 1,
    boats = 0;
  while (l <= r) {
    if (s[l] + s[r] <= limit) l++;
    r--;
    boats++;
  }
  return boats;
}

module.exports = { numRescueBoats };
