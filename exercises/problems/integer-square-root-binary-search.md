# Integer Square Root (Binary Search)

**Level:** Beginner · **Topics:** Binary Search, Math

## Task

Compute `Math.floor(sqrt(x))` without calling `Math.sqrt`. Implement `mySqrt(x)` and export `{ mySqrt }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/integer-square-root-binary-search.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs integer-square-root-binary-search starter` from the repository root.
4. Review the [sample solution](../solution/integer-square-root-binary-search.cjs) and compare approaches.

## Solution explained

**English:** Binary-search largest integer whose square is no greater than the input.

## Example

```js
[mySqrt(4), mySqrt(8), mySqrt(0)];
```

Expected output:

```text
[2,2,0]
```

## Full sample solution

```js
function mySqrt(x) {
  if (x < 2) return x;
  let l = 1,
    r = Math.floor(x / 2),
    ans = 1;
  while (l <= r) {
    const m = Math.floor((l + r) / 2);
    if (m * m <= x) {
      ans = m;
      l = m + 1;
    } else r = m - 1;
  }
  return ans;
}

module.exports = { mySqrt };
```

## Fixture contract

- **Standard example case**

  ```js
  return [mySqrt(4), mySqrt(8), mySqrt(0)];
  ```

  Expected: `[2,2,0]`

- **Alternate test case**

  ```js
  return mySqrt(16);
  ```

  Expected: `4`

- **Edge/boundary case**

  ```js
  return mySqrt(1);
  ```

  Expected: `1`

**Hinglish:** Mid squared ko n se compare karo. Feasible mid store karke higher search karo; otherwise lower. Integer floor root milega.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
