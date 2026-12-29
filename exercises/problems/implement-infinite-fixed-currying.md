# Implement Infinite/Fixed Currying

**Level:** Intermediate · **Topics:** Closures, Functions

## Task

Write `curry(fn)` so calling `curry((a, b, c) => a + b + c)(1)(2)(3)` or `(1, 2)(3)` returns `6` once `fn.length` arguments are collected.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Do not use external libraries

## Example

```js
const sum = curry((a, b, c) => a + b + c); return [sum(1)(2)(3), sum(1, 2)(3), sum(1)(2, 3)];
```
Expected output:

```text
[6,6,6]
```

## Start

1. Open [starter code](../starter/implement-infinite-fixed-currying.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-infinite-fixed-currying starter` from the repository root.
4. Review the [sample solution](../solution/implement-infinite-fixed-currying.cjs) and compare approaches.

## Fixture contract

- **Supports single and grouped args**

  ```js
  const sum = curry((a, b, c) => a + b + c); return [sum(1)(2)(3), sum(1, 2)(3), sum(1)(2, 3)];
  ```

  Expected: `[6,6,6]`

- **Works with multiplication**

  ```js
  const mul = curry((a, b, c) => a * b * c); return mul(2)(3)(4);
  ```

  Expected: `24`

- **Does not leak args between separate calls**

  ```js
  const add = curry((a, b) => a + b); const add5 = add(5); return [add5(1), add5(10)];
  ```

  Expected: `[6,15]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
