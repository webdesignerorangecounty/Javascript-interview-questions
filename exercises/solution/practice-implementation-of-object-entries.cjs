function myEntries(obj) {
  const out = [];
  for (const k of Object.keys(obj)) out.push([k, obj[k]]);
  return out;
}

module.exports = { myEntries };
