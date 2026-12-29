function canConstruct(note, mag) {
  const cnt = {};
  for (const c of mag) cnt[c] = (cnt[c] || 0) + 1;
  for (const c of note) {
    if (!cnt[c]) return false;
    cnt[c]--;
  }
  return true;
}

module.exports = { canConstruct };
