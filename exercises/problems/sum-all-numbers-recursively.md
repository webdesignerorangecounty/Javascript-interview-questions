# Sum All Numbers Recursively

**Level:** Beginner · **Topics:** Recursion, Arrays

## Task

Sum every number nested at any depth inside arrays/objects. Implement `sumNested(val)` and export `{ sumNested }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/sum-all-numbers-recursively.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sum-all-numbers-recursively starter` from the repository root.
4. Review the [sample solution](../solution/sum-all-numbers-recursively.cjs) and compare approaches.

## Solution explained

**English:** Return numeric leaves directly; recursively sum children in arrays and objects, ignoring other primitives.

## Example

```js
sumNested([1, [2, { a: 3, b: [4, 'x'] }]]);
```

Expected output:

```text
10
```

## Full sample solution

```js
function sumNested(val) {
  if (typeof val === 'number') return val;
  if (!val || typeof val !== 'object') return 0;
  const items = Array.isArray(val) ? val : Object.values(val);
  return items.reduce((s, x) => s + sumNested(x), 0);
}

module.exports = { sumNested };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return sumNested([1, [2, { a: 3, b: [4, 'x'] }]]);
  ```

  Expected: `10`

- **Handles alternate/edge case**

  ```js
  return sumNested({});
  ```

  Expected: `0`

- **Handles minimal/empty case**

  ```js
  return sumNested(7);
  ```

  Expected: `7`

**Hinglish:** Number leaf sum mein include, arrays/object children recurse; non-numeric value zero contribute.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
