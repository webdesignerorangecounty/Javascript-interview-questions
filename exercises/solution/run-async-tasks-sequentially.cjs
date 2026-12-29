async function runSequential(tasks) {
  const out = [];
  for (const t of tasks) out.push(await t());
  return out;
}

module.exports = { runSequential };
