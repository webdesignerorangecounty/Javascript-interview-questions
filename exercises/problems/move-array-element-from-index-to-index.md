# Move Array Element From Index To Index

**Level:** Beginner · **Topics:** Arrays

## Task

Implement `moveItem(arr, from, to)` and export `{ moveItem }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/move-array-element-from-index-to-index.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs move-array-element-from-index-to-index starter` from the repository root.
4. Review the [sample solution](../solution/move-array-element-from-index-to-index.cjs) and compare approaches.

## Solution explained

**English:** Copy array, remove element at source index, insert it at target index with splice.

## Example

```js
moveItem(['a', 'b', 'c', 'd'], 0, 2);
```

Expected output:

```text
["b","c","a","d"]
```

## Full sample solution

```js
function moveItem(arr, from, to) {
  const copy = [...arr];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}

module.exports = { moveItem };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return moveItem(['a', 'b', 'c', 'd'], 0, 2);
  ```

  Expected: `["b","c","a","d"]`

- **Handles alternate/edge case**

  ```js
  return moveItem([1, 2, 3], 2, 0);
  ```

  Expected: `[3,1,2]`

- **Handles minimal/empty case**

  ```js
  return moveItem([1, 2], 1, 1);
  ```

  Expected: `[1,2]`

**Hinglish:** Original copy karo, from index se item extract, to index par insert. Remaining values relative order retain.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
