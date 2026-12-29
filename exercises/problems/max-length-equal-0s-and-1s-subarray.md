# Max Length Equal 0s and 1s Subarray

**Level:** Intermediate · **Topics:** Prefix Sum, Hashing

## Task

Find maximum length of contiguous subarray with equal number of 0 and 1. Implement `findMaxLengthBinary(nums)` and export `{ findMaxLengthBinary }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/max-length-equal-0s-and-1s-subarray.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs max-length-equal-0s-and-1s-subarray starter` from the repository root.
4. Review the [sample solution](../solution/max-length-equal-0s-and-1s-subarray.cjs) and compare approaches.

## Solution explained

**English:** Treat zero as minus one and one as plus one; equal prefix sums imply balanced subarray, track earliest index.

## Example

```js
[findMaxLengthBinary([0, 1]), findMaxLengthBinary([0, 1, 0])];
```

Expected output:

```text
[2,2]
```

## Full sample solution

```js
function findMaxLengthBinary(nums) {
  const first = new Map([[0, -1]]);
  let bal = 0,
    best = 0;
  nums.forEach((n, i) => {
    bal += n === 1 ? 1 : -1;
    if (first.has(bal)) best = Math.max(best, i - first.get(bal));
    else first.set(bal, i);
  });
  return best;
}

module.exports = { findMaxLengthBinary };
```

## Fixture contract

- **Standard example case**

  ```js
  return [findMaxLengthBinary([0, 1]), findMaxLengthBinary([0, 1, 0])];
  ```

  Expected: `[2,2]`

- **Alternate test case**

  ```js
  return findMaxLengthBinary([0, 0, 1, 0, 0, 0, 1, 1]);
  ```

  Expected: `6`

- **Edge/boundary case**

  ```js
  return findMaxLengthBinary([1]);
  ```

  Expected: `0`

**Hinglish:** Zeros/ones count balance prefix; same balance repeat toh interval equal counts. First occurrence se longest gap.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
