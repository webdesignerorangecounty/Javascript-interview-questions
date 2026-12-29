function createStepper(start, end, step = 1) {
  let cur = start;
  return () => {
    if (cur >= end) return { done: true, value: null };
    const value = cur;
    cur += step;
    return { done: false, value };
  };
}

module.exports = { createStepper };
