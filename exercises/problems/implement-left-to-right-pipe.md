# Implement Left-to-Right Pipe

**Level:** Beginner · **Topics:** Functions, Higher Order Functions

## Task

Compose functions from left to right starting with initial input. Implement `pipe(...fns)` and export `{ pipe }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-left-to-right-pipe.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-left-to-right-pipe starter` from the repository root.
4. Review the [sample solution](../solution/implement-left-to-right-pipe.cjs) and compare approaches.

## Solution explained

**English:** Reduce through supplied functions from left to right.

## Example

```js
pipe(
  (x) => x + 1,
  (x) => x * 3
)(4);
```

Expected output:

```text
15
```

## Full sample solution

```js
function pipe(...fns) {
  return (val) => fns.reduce((acc, fn) => fn(acc), val);
}

module.exports = { pipe };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return pipe(
    (x) => x + 1,
    (x) => x * 3
  )(4);
  ```

  Expected: `15`

- **Handles alternate/edge case**

  ```js
  return pipe(
    (s) => s.trim(),
    (s) => s.toUpperCase()
  )('  hi ');
  ```

  Expected: `"HI"`

- **Handles minimal/empty case**

  ```js
  return pipe()(9);
  ```

  Expected: `9`

**Hinglish:** Input first function ko, output second ko. reduce accumulator chain se next transform milta hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
