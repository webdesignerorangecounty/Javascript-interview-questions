function twoOutOfThree(a, b, c) {
  const s1 = new Set(a),
    s2 = new Set(b),
    s3 = new Set(c),
    all = new Set([...s1, ...s2, ...s3]);
  return [...all].filter((x) => s1.has(x) + s2.has(x) + s3.has(x) >= 2);
}

module.exports = { twoOutOfThree };
