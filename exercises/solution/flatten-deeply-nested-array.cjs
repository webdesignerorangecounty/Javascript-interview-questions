function flattenArray(arr, depth = Infinity) {
  if (!Array.isArray(arr) || depth <= 0)
    return Array.isArray(arr) ? arr.slice() : [arr];
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flattenArray(item, depth - 1));
    } else {
      result.push(item);
    }
  }
  return result;
}

module.exports = { flattenArray };
