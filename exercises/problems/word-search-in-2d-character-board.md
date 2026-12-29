# Word Search in 2D Character Board

**Level:** Intermediate · **Topics:** Matrix, Backtracking

## Task

Return true if `word` exists sequentially in adjacent horizontal/vertical grid cells. Implement `existWord(board, word)` and export `{ existWord }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/word-search-in-2d-character-board.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs word-search-in-2d-character-board starter` from the repository root.
4. Review the [sample solution](../solution/word-search-in-2d-character-board.cjs) and compare approaches.

## Solution explained

**English:** Search board with DFS from candidate first-letter cells, remembering visited cells and backtracking.

## Example

```js
existWord(
  [
    ['A', 'B', 'C', 'E'],
    ['S', 'F', 'C', 'S'],
    ['A', 'D', 'E', 'E'],
  ],
  'ABCCED'
);
```

Expected output:

```text
true
```

## Full sample solution

```js
function existWord(board, word) {
  const R = board.length,
    C = board[0].length;
  function dfs(r, c, i) {
    if (i === word.length) return true;
    if (r < 0 || c < 0 || r >= R || c >= C || board[r][c] !== word[i]) return false;
    const tmp = board[r][c];
    board[r][c] = '#';
    const ok =
      dfs(r + 1, c, i + 1) ||
      dfs(r - 1, c, i + 1) ||
      dfs(r, c + 1, i + 1) ||
      dfs(r, c - 1, i + 1);
    board[r][c] = tmp;
    return ok;
  }
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) if (dfs(r, c, 0)) return true;
  return false;
}

module.exports = { existWord };
```

## Fixture contract

- **Standard example case**

  ```js
  return existWord(
    [
      ['A', 'B', 'C', 'E'],
      ['S', 'F', 'C', 'S'],
      ['A', 'D', 'E', 'E'],
    ],
    'ABCCED'
  );
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return existWord(
    [
      ['A', 'B'],
      ['C', 'D'],
    ],
    'ABDC'
  );
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return existWord([['A']], 'B');
  ```

  Expected: `false`

**Hinglish:** Word char match par four neighbors recurse without reusing cell. Fail par visited undo; full word matched true.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
