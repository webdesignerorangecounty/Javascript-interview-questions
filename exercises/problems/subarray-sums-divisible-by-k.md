# Subarray Sums Divisible by K

**Level:** Intermediate · **Topics:** Prefix Sum, Hashing

## Task

Count contiguous subarrays whose sum is divisible by `k`. Implement `subarraysDivByK(nums, k)` and export `{ subarraysDivByK }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/subarray-sums-divisible-by-k.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs subarray-sums-divisible-by-k starter` from the repository root.
4. Review the [sample solution](../solution/subarray-sums-divisible-by-k.cjs) and compare approaches.

## Solution explained

**English:** Maintain normalized prefix remainders; equal remainders indicate subarray sum divisible by k.

## Example

```js
subarraysDivByK([4, 5, 0, -2, -3, 1], 5);
```

Expected output:

```text
7
```

## Full sample solution

```js
function subarraysDivByK(nums, k) {
  const remCnt = new Array(k).fill(0);
  remCnt[0] = 1;
  let sum = 0,
    ans = 0;
  for (const n of nums) {
    sum += n;
    const r = ((sum % k) + k) % k;
    ans += remCnt[r];
    remCnt[r]++;
  }
  return ans;
}

module.exports = { subarraysDivByK };
```

## Fixture contract

- **Standard example case**

  ```js
  return subarraysDivByK([4, 5, 0, -2, -3, 1], 5);
  ```

  Expected: `7`

- **Alternate test case**

  ```js
  return subarraysDivByK([5], 9);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return subarraysDivByK([0, 0], 2);
  ```

  Expected: `3`

**Hinglish:** Prefix remainder k ke saath normalize karo, including negative sum. Pehle same remainder ki frequency add; initial zero remainder count 1.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
