async function promisePool(tasks, concurrency = 2) {
  const results = new Array(tasks.length); let idx = 0; async function worker() { while (idx < tasks.length) { const cur = idx++; results[cur] = await tasks[cur](); } } await Promise.all(Array.from({ length: Math.min(concurrency, tasks.length) }, worker)); return results;
}

module.exports = { promisePool };
