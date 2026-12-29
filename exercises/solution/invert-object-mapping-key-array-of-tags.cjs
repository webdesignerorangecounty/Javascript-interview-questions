function invertGroups(obj) {
  const out = {};
  for (const [k, list] of Object.entries(obj))
    for (const tag of list) (out[tag] ||= []).push(k);
  return out;
}

module.exports = { invertGroups };
