# Counting Bits (0..N Popcount)

**Level:** Beginner · **Topics:** Bit Manipulation, Dynamic Programming

## Task

Return array of number of `1` bits for every `i` from `0` to `n`. Implement `countBits(n)` and export `{ countBits }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
countBits(5);
```
Expected output:

```text
[0,1,1,2,1,2]
```

## Start

1. Open [starter code](../starter/counting-bits-0-n-popcount.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs counting-bits-0-n-popcount starter` from the repository root.
4. Review the [sample solution](../solution/counting-bits-0-n-popcount.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return countBits(5);
  ```

  Expected: `[0,1,1,2,1,2]`

- **Alternate test case**

  ```js
  return countBits(0);
  ```

  Expected: `[0]`

- **Edge/boundary case**

  ```js
  return countBits(2);
  ```

  Expected: `[0,1,1]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
