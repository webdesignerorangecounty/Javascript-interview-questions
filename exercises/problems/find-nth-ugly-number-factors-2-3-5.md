# Find Nth Ugly Number (Factors 2, 3, 5)

**Level:** Intermediate · **Topics:** Dynamic Programming, Math

## Task

Compute the `n`th ugly number (`1, 2, 3, 4, 5, 6, 8, ...`). Implement `nthUglyNumber(n)` and export `{ nthUglyNumber }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-nth-ugly-number-factors-2-3-5.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-nth-ugly-number-factors-2-3-5 starter` from the repository root.
4. Review the [sample solution](../solution/find-nth-ugly-number-factors-2-3-5.cjs) and compare approaches.

## Solution explained

**English:** Generate ugly numbers in increasing order using pointers for previously generated values times 2, 3 and 5.

## Example

```js
[nthUglyNumber(10), nthUglyNumber(1)];
```

Expected output:

```text
[12,1]
```

## Full sample solution

```js
function nthUglyNumber(n) {
  const u = new Array(n);
  u[0] = 1;
  let i2 = 0,
    i3 = 0,
    i5 = 0;
  for (let i = 1; i < n; i++) {
    const nxt = Math.min(u[i2] * 2, u[i3] * 3, u[i5] * 5);
    u[i] = nxt;
    if (nxt === u[i2] * 2) i2++;
    if (nxt === u[i3] * 3) i3++;
    if (nxt === u[i5] * 5) i5++;
  }
  return u[n - 1];
}

module.exports = { nthUglyNumber };
```

## Fixture contract

- **Standard example case**

  ```js
  return [nthUglyNumber(10), nthUglyNumber(1)];
  ```

  Expected: `[12,1]`

- **Alternate test case**

  ```js
  return nthUglyNumber(7);
  ```

  Expected: `8`

- **Edge/boundary case**

  ```js
  return nthUglyNumber(15);
  ```

  Expected: `24`

**Hinglish:** Next min(2*a,3*b,5*c) generate karo; equal minimum dene wale pointers advance to avoid duplicates. nth sequence value answer.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
