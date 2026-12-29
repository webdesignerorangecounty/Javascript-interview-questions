# Implement Right-to-Left Compose

**Level:** Beginner · **Topics:** Functions, Higher Order Functions

## Task

Compose functions from right to left. Implement `compose(...fns)` and export `{ compose }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-right-to-left-compose.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-right-to-left-compose starter` from the repository root.
4. Review the [sample solution](../solution/implement-right-to-left-compose.cjs) and compare approaches.

## Solution explained

**English:** Evaluate the function sequence with reduceRight to compose right-to-left.

## Example

```js
compose(
  (x) => x * 3,
  (x) => x + 1
)(4);
```

Expected output:

```text
15
```

## Full sample solution

```js
function compose(...fns) {
  return (val) => fns.reduceRight((acc, fn) => fn(acc), val);
}

module.exports = { compose };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return compose(
    (x) => x * 3,
    (x) => x + 1
  )(4);
  ```

  Expected: `15`

- **Handles alternate/edge case**

  ```js
  return compose(
    (x) => x - 2,
    (x) => x * 5
  )(3);
  ```

  Expected: `13`

- **Handles minimal/empty case**

  ```js
  return compose()(7);
  ```

  Expected: `7`

**Hinglish:** Last function input pe apply, phir uska output left wale function ko; isi order mein compose execute hota hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
