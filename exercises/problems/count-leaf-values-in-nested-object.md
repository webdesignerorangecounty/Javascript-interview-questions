# Count Leaf Values in Nested Object

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Count total primitive leaf values inside a nested object. Implement `countLeaves(obj)` and export `{ countLeaves }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/count-leaf-values-in-nested-object.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-leaf-values-in-nested-object starter` from the repository root.
4. Review the [sample solution](../solution/count-leaf-values-in-nested-object.cjs) and compare approaches.

## Solution explained

**English:** Treat primitive/null as one leaf; recursively total children of each nested container.

## Example

```js
countLeaves({ a: 1, b: { c: 2, d: [3, 4] } });
```

Expected output:

```text
4
```

## Full sample solution

```js
function countLeaves(obj) {
  if (obj === null || typeof obj !== 'object') return 1;
  let sum = 0;
  for (const v of Object.values(obj)) sum += countLeaves(v);
  return sum;
}

module.exports = { countLeaves };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return countLeaves({ a: 1, b: { c: 2, d: [3, 4] } });
  ```

  Expected: `4`

- **Handles alternate/edge case**

  ```js
  return countLeaves({ x: null });
  ```

  Expected: `1`

- **Handles minimal/empty case**

  ```js
  return countLeaves({});
  ```

  Expected: `0`

**Hinglish:** Object/array values recursively visit karo. Non-object ya null ek leaf, empty container no leaves.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
