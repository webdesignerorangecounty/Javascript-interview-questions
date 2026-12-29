function partition(arr, pred) {
  const pass = [],
    fail = [];
  for (const x of arr) (pred(x) ? pass : fail).push(x);
  return [pass, fail];
}

module.exports = { partition };
