function generateParenthesis(n) {
  const out = [];
  function dfs(s, open, close) {
    if (s.length === 2 * n) return out.push(s);
    if (open < n) dfs(s + '(', open + 1, close);
    if (close < open) dfs(s + ')', open, close + 1);
  }
  dfs('', 0, 0);
  return out;
}

module.exports = { generateParenthesis };
