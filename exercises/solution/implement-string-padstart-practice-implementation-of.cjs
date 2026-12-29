function padLeft(s, targetLen, fill = ' ') {
  let str = String(s);
  if (str.length >= targetLen) return str;
  const padLen = targetLen - str.length;
  let prefix = '';
  while (prefix.length < padLen) prefix += fill;
  return prefix.slice(0, padLen) + str;
}

module.exports = { padLeft };
