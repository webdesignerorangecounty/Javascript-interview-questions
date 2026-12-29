# Take Last N Elements Safely

**Level:** Beginner · **Topics:** Arrays

## Task

Implement `takeRight(arr, n = 1)` and export `{ takeRight }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/take-last-n-elements-safely.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs take-last-n-elements-safely starter` from the repository root.
4. Review the [sample solution](../solution/take-last-n-elements-safely.cjs) and compare approaches.

## Solution explained

**English:** Return empty for nonpositive n, otherwise use slice with negative offset.

## Example

```js
takeRight([1, 2, 3, 4], 2);
```

Expected output:

```text
[3,4]
```

## Full sample solution

```js
function takeRight(arr, n = 1) {
  if (n <= 0) return [];
  return arr.slice(-n);
}

module.exports = { takeRight };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return takeRight([1, 2, 3, 4], 2);
  ```

  Expected: `[3,4]`

- **Handles alternate/edge case**

  ```js
  return takeRight([1, 2], 5);
  ```

  Expected: `[1,2]`

- **Handles minimal/empty case**

  ```js
  return takeRight([1, 2], 0);
  ```

  Expected: `[]`

**Hinglish:** Last n elements slice(-n) se milte hain; n<=0 explicitly empty, input untouched.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
