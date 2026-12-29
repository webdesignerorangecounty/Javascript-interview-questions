function parseCsvLine(line) {
  const out = [];
  let cur = '',
    quoted = false,
    closed = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted) {
      if (c !== '"') cur += c;
      else if (line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        quoted = false;
        closed = true;
      }
    } else if (c === ',') {
      out.push(cur);
      cur = '';
      closed = false;
    } else if (closed)
      throw new SyntaxError('Unexpected character after closing quote');
    else if (c === '"') {
      if (cur) throw new SyntaxError('Unexpected quote');
      quoted = true;
    } else cur += c;
  }
  if (quoted) throw new SyntaxError('Unclosed quote');
  out.push(cur);
  return out;
}

module.exports = { parseCsvLine };
