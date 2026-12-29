function parseCookies(header) {
  const out = Object.create(null);
  if (!header) return out;
  for (const p of header.split(';')) {
    const idx = p.indexOf('=');
    if (idx === -1) continue;
    const key = p.slice(0, idx).trim(),
      raw = p.slice(idx + 1).trim();
    if (!key) continue;
    try {
      out[key] = decodeURIComponent(raw);
    } catch {
      out[key] = raw;
    }
  }
  return out;
}

module.exports = { parseCookies };
