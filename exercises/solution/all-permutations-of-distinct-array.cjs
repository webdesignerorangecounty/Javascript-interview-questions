function permute(nums) {
  const out = [];
  function dfs(cur, used) {
    if (cur.length === nums.length) return out.push([...cur]);
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      cur.push(nums[i]);
      dfs(cur, used);
      cur.pop();
      used[i] = false;
    }
  }
  dfs([], []);
  return out;
}

module.exports = { permute };
