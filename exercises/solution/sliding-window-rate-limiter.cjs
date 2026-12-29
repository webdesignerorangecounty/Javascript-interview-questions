function createRateLimiter(limit, windowMs) {
  const hits = new Map();
  return (id, now = Date.now()) => {
    const list = (hits.get(id) || []).filter((t) => now - t < windowMs);
    if (list.length >= limit) {
      hits.set(id, list);
      return false;
    }
    list.push(now);
    hits.set(id, list);
    return true;
  };
}

module.exports = { createRateLimiter };
