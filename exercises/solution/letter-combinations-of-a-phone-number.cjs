function letterCombinations(digits) {
  if (!digits) return [];
  const map = {
    2: 'abc',
    3: 'def',
    4: 'ghi',
    5: 'jkl',
    6: 'mno',
    7: 'pqrs',
    8: 'tuv',
    9: 'wxyz',
  };
  let out = [''];
  for (const d of digits) {
    const next = [];
    for (const p of out) for (const c of map[d]) next.push(p + c);
    out = next;
  }
  return out;
}

module.exports = { letterCombinations };
