# Union of Multiple Arrays

**Level:** Beginner · **Topics:** Arrays, Set

## Task

Implement `union(...arrays)` and export `{ union }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/union-of-multiple-arrays.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs union-of-multiple-arrays starter` from the repository root.
4. Review the [sample solution](../solution/union-of-multiple-arrays.cjs) and compare approaches.

## Solution explained

**English:** Flatten the input arrays by one level into a Set, then return unique values in encounter order.

## Example

```js
union([1, 2], [2, 3], [3, 4]);
```

Expected output:

```text
[1,2,3,4]
```

## Full sample solution

```js
function union(...arrays) {
  return Array.from(new Set(arrays.flat()));
}

module.exports = { union };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return union([1, 2], [2, 3], [3, 4]);
  ```

  Expected: `[1,2,3,4]`

- **Handles alternate/edge case**

  ```js
  return union([], [1]);
  ```

  Expected: `[1]`

- **Handles minimal/empty case**

  ```js
  return union([]);
  ```

  Expected: `[]`

**Hinglish:** All arrays concat-like flatten karke Set banate hain; duplicates remove aur encounter order se result.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
