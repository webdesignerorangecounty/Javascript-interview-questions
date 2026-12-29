function parseCsvLine(line) {
  const out=[]; let cur='', inQ=false; for(let i=0;i<line.length;i++){ const c=line[i]; if(c==='"'){ inQ=!inQ; } else if(c===','&&!inQ){ out.push(cur); cur=''; } else cur+=c; } out.push(cur); return out;
}

module.exports = { parseCsvLine };
