# Longest Mountain Subarray Length

**Level:** Intermediate · **Topics:** Two Pointers, Arrays

## Task

Return length of longest contiguous subarray that strictly increases then strictly decreases (length >= 3). Implement `longestMountain(a)` and export `{ longestMountain }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/longest-mountain-subarray-length.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs longest-mountain-subarray-length starter` from the repository root.
4. Review the [sample solution](../solution/longest-mountain-subarray-length.cjs) and compare approaches.

## Solution explained

**English:** Find strictly rising then strictly falling contiguous segments and retain longest mountain with both sides.

## Example

```js
[longestMountain([2, 1, 4, 7, 3, 2, 5]), longestMountain([2, 2, 2])];
```

Expected output:

```text
[5,0]
```

## Full sample solution

```js
function longestMountain(a) {
  let best = 0,
    i = 1;
  while (i < a.length - 1) {
    if (a[i] > a[i - 1] && a[i] > a[i + 1]) {
      let l = i - 1,
        r = i + 1;
      while (l > 0 && a[l] > a[l - 1]) l--;
      while (r < a.length - 1 && a[r] > a[r + 1]) r++;
      best = Math.max(best, r - l + 1);
      i = r + 1;
    } else i++;
  }
  return best;
}

module.exports = { longestMountain };
```

## Fixture contract

- **Standard example case**

  ```js
  return [longestMountain([2, 1, 4, 7, 3, 2, 5]), longestMountain([2, 2, 2])];
  ```

  Expected: `[5,0]`

- **Alternate test case**

  ```js
  return longestMountain([0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 0]);
  ```

  Expected: `11`

- **Edge/boundary case**

  ```js
  return longestMountain([1, 2]);
  ```

  Expected: `0`

**Hinglish:** Peak ke around left uphill/right downhill length; dono nonempty valid. Max contiguous mountain length.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
