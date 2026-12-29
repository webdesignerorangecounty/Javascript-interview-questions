# Sum Even Numbers in Nested Array

**Level:** Beginner · **Topics:** Arrays, Recursion

## Task

Implement `sumNestedEvens(arr)` and export `{ sumNestedEvens }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/sum-even-numbers-in-nested-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sum-even-numbers-in-nested-array starter` from the repository root.
4. Review the [sample solution](../solution/sum-even-numbers-in-nested-array.cjs) and compare approaches.

## Solution explained

**English:** Recursively traverse nested arrays, accumulating only even numeric leaves.

## Example

```js
sumNestedEvens([1, [2, [3, 4]], 6]);
```

Expected output:

```text
12
```

## Full sample solution

```js
function sumNestedEvens(arr) {
  let s = 0;
  for (const x of arr)
    s += Array.isArray(x)
      ? sumNestedEvens(x)
      : typeof x === 'number' && x % 2 === 0
        ? x
        : 0;
  return s;
}

module.exports = { sumNestedEvens };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return sumNestedEvens([1, [2, [3, 4]], 6]);
  ```

  Expected: `12`

- **Handles alternate/edge case**

  ```js
  return sumNestedEvens([1, 3, 5]);
  ```

  Expected: `0`

- **Handles minimal/empty case**

  ```js
  return sumNestedEvens([]);
  ```

  Expected: `0`

**Hinglish:** Array nested ho toh values recursively process; number divisible by 2 sum mein, others ignore.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
