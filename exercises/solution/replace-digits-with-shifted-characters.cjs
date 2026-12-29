function replaceDigits(s) {
  let out = '';
  for (let i = 0; i < s.length; i++)
    out += i % 2 ? String.fromCharCode(s.charCodeAt(i - 1) + Number(s[i])) : s[i];
  return out;
}

module.exports = { replaceDigits };
