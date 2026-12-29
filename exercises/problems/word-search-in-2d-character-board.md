# Word Search in 2D Character Board

**Level:** Intermediate · **Topics:** Matrix, Backtracking

## Task

Return true if `word` exists sequentially in adjacent horizontal/vertical grid cells. Implement `existWord(board, word)` and export `{ existWord }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
existWord([['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'ABCCED');
```
Expected output:

```text
true
```

## Start

1. Open [starter code](../starter/word-search-in-2d-character-board.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs word-search-in-2d-character-board starter` from the repository root.
4. Review the [sample solution](../solution/word-search-in-2d-character-board.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return existWord([['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'ABCCED');
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return existWord([['A','B'],['C','D']], 'ABDC');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return existWord([['A']], 'B');
  ```

  Expected: `false`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
