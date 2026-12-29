function parseEnvText(txt) {
  const out = {};
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const idx = line.indexOf('=');
    if (idx !== -1) out[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
  }
  return out;
}

module.exports = { parseEnvText };
