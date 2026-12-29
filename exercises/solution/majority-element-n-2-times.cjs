function majorityElement(nums) {
  let cand = null,
    cnt = 0;
  for (const n of nums) {
    if (cnt === 0) cand = n;
    cnt += n === cand ? 1 : -1;
  }
  return cand;
}

module.exports = { majorityElement };
