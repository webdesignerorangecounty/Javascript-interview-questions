function flattenOnce(arr) {
  const out = [];
  for (const x of arr)
    if (Array.isArray(x)) out.push(...x);
    else out.push(x);
  return out;
}

module.exports = { flattenOnce };
