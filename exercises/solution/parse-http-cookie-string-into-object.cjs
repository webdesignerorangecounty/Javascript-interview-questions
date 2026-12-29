function parseCookies(header) {
  if (!header) return {}; const out={}; for(const p of header.split(';')){ const idx=p.indexOf('='); if(idx!==-1) out[p.slice(0,idx).trim()]=decodeURIComponent(p.slice(idx+1).trim()); } return out;
}

module.exports = { parseCookies };
