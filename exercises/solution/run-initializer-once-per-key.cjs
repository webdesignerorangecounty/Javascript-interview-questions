function onceByKey(fn) {
  const seen = new Map();
  return (k, ...rest) => {
    if (!seen.has(k)) seen.set(k, fn(k, ...rest));
    return seen.get(k);
  };
}

module.exports = { onceByKey };
