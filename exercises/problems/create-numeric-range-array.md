# Create Numeric Range Array

**Level:** Beginner · **Topics:** Arrays, Math

## Task

Implement `range(start, end, step = 1)` and export `{ range }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/create-numeric-range-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs create-numeric-range-array starter` from the repository root.
4. Review the [sample solution](../solution/create-numeric-range-array.cjs) and compare approaches.

## Solution explained

**English:** Advance by step toward exclusive end, supporting descending ranges and rejecting zero step with empty output.

## Example

```js
range(0, 5);
```

Expected output:

```text
[0,1,2,3,4]
```

## Full sample solution

```js
function range(start, end, step = 1) {
  const out = [];
  if (step === 0) return out;
  if (step > 0) for (let i = start; i < end; i += step) out.push(i);
  else for (let i = start; i > end; i += step) out.push(i);
  return out;
}

module.exports = { range };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return range(0, 5);
  ```

  Expected: `[0,1,2,3,4]`

- **Handles alternate/edge case**

  ```js
  return range(5, 0, -2);
  ```

  Expected: `[5,3,1]`

- **Handles minimal/empty case**

  ```js
  return range(2, 2);
  ```

  Expected: `[]`

**Hinglish:** Positive step i<end, negative i>end tak values push. End included nahi, zero step empty.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
