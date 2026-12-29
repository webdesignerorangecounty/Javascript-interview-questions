# Word Ladder Shortest Transformation

**Level:** Advanced · **Topics:** Graphs, BFS

## Task

Return shortest transformation length from `begin` to `end` changing 1 char per step. Implement `ladderLength(begin, end, wordList)` and export `{ ladderLength }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/word-ladder-shortest-transformation.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs word-ladder-shortest-transformation starter` from the repository root.
4. Review the [sample solution](../solution/word-ladder-shortest-transformation.cjs) and compare approaches.

## Solution explained

**English:** BFS from begin word through one-letter dictionary mutations; remove enqueued words to avoid revisits.

## Example

```js
ladderLength('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog']);
```

Expected output:

```text
5
```

## Full sample solution

```js
function ladderLength(begin, end, wordList) {
  const set = new Set(wordList);
  if (!set.has(end)) return 0;
  const q = [[begin, 1]];
  while (q.length) {
    const [w, steps] = q.shift();
    if (w === end) return steps;
    for (let i = 0; i < w.length; i++)
      for (let c = 97; c <= 122; c++) {
        const nw = w.slice(0, i) + String.fromCharCode(c) + w.slice(i + 1);
        if (set.has(nw)) {
          set.delete(nw);
          q.push([nw, steps + 1]);
        }
      }
  }
  return 0;
}

module.exports = { ladderLength };
```

## Fixture contract

- **Standard example case**

  ```js
  return ladderLength('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog']);
  ```

  Expected: `5`

- **Alternate test case**

  ```js
  return ladderLength('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log']);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return ladderLength('a', 'c', ['c']);
  ```

  Expected: `2`

**Hinglish:** Har word ke ek character ko a-z replace karo, dictionary valid neighbor queue. Level count shortest transformation.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
