function minAddToMakeValid(s) {
  let open = 0,
    add = 0;
  for (const c of s) {
    if (c === '(') open++;
    else if (open > 0) open--;
    else add++;
  }
  return open + add;
}

module.exports = { minAddToMakeValid };
