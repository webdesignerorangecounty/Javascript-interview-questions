function paginate(arr, page = 1, pageSize = 5) {
  const totalPages = Math.max(1, Math.ceil(arr.length / pageSize));
  const p = Math.min(Math.max(1, page), totalPages);
  const start = (p - 1) * pageSize;
  return { items: arr.slice(start, start + pageSize), page: p, totalPages };
}

module.exports = { paginate };
