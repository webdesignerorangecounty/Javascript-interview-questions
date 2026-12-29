# Word Ladder Shortest Transformation

**Level:** Advanced · **Topics:** Graphs, BFS

## Task

Return shortest transformation length from `begin` to `end` changing 1 char per step. Implement `ladderLength(begin, end, wordList)` and export `{ ladderLength }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
ladderLength('hit','cog',['hot','dot','dog','lot','log','cog']);
```
Expected output:

```text
5
```

## Start

1. Open [starter code](../starter/word-ladder-shortest-transformation.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs word-ladder-shortest-transformation starter` from the repository root.
4. Review the [sample solution](../solution/word-ladder-shortest-transformation.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return ladderLength('hit','cog',['hot','dot','dog','lot','log','cog']);
  ```

  Expected: `5`

- **Alternate test case**

  ```js
  return ladderLength('hit','cog',['hot','dot','dog','lot','log']);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return ladderLength('a','c',['c']);
  ```

  Expected: `2`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
