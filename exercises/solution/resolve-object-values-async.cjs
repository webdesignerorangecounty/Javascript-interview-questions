async function resolveObjectPromises(obj) {
  return Promise.all(Object.entries(obj).map(async ([k, v]) => [k, await v])).then(
    Object.fromEntries
  );
}

module.exports = { resolveObjectPromises };
