function idMaker(prefix = 'id') {
  let n = 0;
  return () => prefix + '_' + ++n;
}

module.exports = { idMaker };
