async function mapAsync(arr, fn) {
  return Promise.all(arr.map((x, i) => fn(x, i)));
}

module.exports = { mapAsync };
