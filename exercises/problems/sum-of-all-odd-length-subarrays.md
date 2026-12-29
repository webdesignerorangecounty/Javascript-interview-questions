# Sum of All Odd-Length Subarrays

**Level:** Beginner · **Topics:** Arrays, Math

## Task

Compute sum of every contiguous subarray with odd length. Implement `sumOddLengthSubarrays(arr)` and export `{ sumOddLengthSubarrays }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/sum-of-all-odd-length-subarrays.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sum-of-all-odd-length-subarrays starter` from the repository root.
4. Review the [sample solution](../solution/sum-of-all-odd-length-subarrays.cjs) and compare approaches.

## Solution explained

**English:** For index i, (i+1)*(n-i) subarrays contain it; ceil(half) of those have odd length, so multiply by the contribution.

## Example

```js
sumOddLengthSubarrays([1, 4, 2, 5, 3]);
```

Expected output:

```text
58
```

## Full sample solution

```js
function sumOddLengthSubarrays(arr) {
  const n = arr.length;
  let ans = 0;
  for (let i = 0; i < n; i++) ans += Math.ceil(((i + 1) * (n - i)) / 2) * arr[i];
  return ans;
}

module.exports = { sumOddLengthSubarrays };
```

## Fixture contract

- **Standard example case**

  ```js
  return sumOddLengthSubarrays([1, 4, 2, 5, 3]);
  ```

  Expected: `58`

- **Alternate test case**

  ```js
  return sumOddLengthSubarrays([1, 2]);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return sumOddLengthSubarrays([10, 11, 12]);
  ```

  Expected: `66`

**Hinglish:** Har element kitne subarrays mein present hai count=(i+1)*(n-i). Odd length contribution ceil(count/2)*value, sab add karo.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
