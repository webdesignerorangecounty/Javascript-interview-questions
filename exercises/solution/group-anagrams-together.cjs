function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const k = s.split('').sort().join('');
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(s);
  }
  return Array.from(map.values());
}

module.exports = { groupAnagrams };
