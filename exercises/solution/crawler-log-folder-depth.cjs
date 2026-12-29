function minOperationsFolder(logs) {
  let d = 0;
  for (const l of logs) {
    if (l === '../') d = Math.max(0, d - 1);
    else if (l !== './') d++;
  }
  return d;
}

module.exports = { minOperationsFolder };
