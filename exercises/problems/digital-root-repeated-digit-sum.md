# Digital Root (Repeated Digit Sum)

**Level:** Beginner · **Topics:** Math, Recursion

## Task

Implement `digitalRoot(n)` and export `{ digitalRoot }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/digital-root-repeated-digit-sum.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs digital-root-repeated-digit-sum starter` from the repository root.
4. Review the [sample solution](../solution/digital-root-repeated-digit-sum.cjs) and compare approaches.

## Solution explained

**English:** Use the arithmetic digital-root identity 1+((n-1)%9) for positive integers, with zero handled separately.

## Example

```js
[digitalRoot(38), digitalRoot(0), digitalRoot(99)];
```

Expected output:

```text
[2,0,9]
```

## Full sample solution

```js
function digitalRoot(n) {
  if (n === 0) return 0;
  return 1 + ((n - 1) % 9);
}

module.exports = { digitalRoot };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [digitalRoot(38), digitalRoot(0), digitalRoot(99)];
  ```

  Expected: `[2,0,9]`

- **Handles alternate/edge case**

  ```js
  return digitalRoot(5);
  ```

  Expected: `5`

- **Handles minimal/empty case**

  ```js
  return digitalRoot(1234);
  ```

  Expected: `1`

**Hinglish:** Digits repeated sum ka equivalent remainder-9 formula hai. n=0 par 0; positive n ke liye 1+((n-1)%9).

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
