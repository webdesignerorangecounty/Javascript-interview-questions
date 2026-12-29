function groupConsecutive(arr) {
  if (!arr.length) return [];
  const out = [[arr[0]]];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] === arr[i - 1]) out[out.length - 1].push(arr[i]);
    else out.push([arr[i]]);
  }
  return out;
}

module.exports = { groupConsecutive };
