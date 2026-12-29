function toggleItem(arr, val) {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
}

module.exports = { toggleItem };
