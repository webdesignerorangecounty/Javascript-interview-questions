# Negate Higher-Order Predicate

**Level:** Beginner · **Topics:** Functions, Higher Order Functions

## Task

Implement `negate(pred)` and export `{ negate }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/negate-higher-order-predicate.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs negate-higher-order-predicate starter` from the repository root.
4. Review the [sample solution](../solution/negate-higher-order-predicate.cjs) and compare approaches.

## Solution explained

**English:** Return a wrapper that calls a supplied predicate and negates its truthiness.

## Example

```js
const isOdd = negate((n) => n % 2 === 0);
return [1, 2, 3, 4].filter(isOdd);
```

Expected output:

```text
[1,3]
```

## Full sample solution

```js
function negate(pred) {
  return function (...args) {
    return !pred.apply(this, args);
  };
}

module.exports = { negate };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const isOdd = negate((n) => n % 2 === 0);
  return [1, 2, 3, 4].filter(isOdd);
  ```

  Expected: `[1,3]`

- **Handles alternate/edge case**

  ```js
  return negate(() => true)();
  ```

  Expected: `false`

- **Handles minimal/empty case**

  ```js
  return negate(() => false)();
  ```

  Expected: `true`

**Hinglish:** Higher-order negate callback ke args forward karta hai aur predicate result ka boolean opposite return.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
