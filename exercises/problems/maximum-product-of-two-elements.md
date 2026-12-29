# Maximum Product of Two Elements

**Level:** Beginner · **Topics:** Arrays, Sorting

## Task

Choose `i != j` maximizing `(nums[i]-1) * (nums[j]-1)`. Implement `maxProductTwo(nums)` and export `{ maxProductTwo }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/maximum-product-of-two-elements.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-product-of-two-elements starter` from the repository root.
4. Review the [sample solution](../solution/maximum-product-of-two-elements.cjs) and compare approaches.

## Solution explained

**English:** Identify two largest elements and compute product after subtracting one from each under positive-value contract.

## Example

```js
maxProductTwo([3, 4, 5, 2]);
```

Expected output:

```text
12
```

## Full sample solution

```js
function maxProductTwo(nums) {
  let m1 = 0,
    m2 = 0;
  for (const n of nums) {
    if (n > m1) {
      m2 = m1;
      m1 = n;
    } else if (n > m2) m2 = n;
  }
  return (m1 - 1) * (m2 - 1);
}

module.exports = { maxProductTwo };
```

## Fixture contract

- **Standard example case**

  ```js
  return maxProductTwo([3, 4, 5, 2]);
  ```

  Expected: `12`

- **Alternate test case**

  ```js
  return maxProductTwo([1, 5, 4, 5]);
  ```

  Expected: `16`

- **Edge/boundary case**

  ```js
  return maxProductTwo([3, 7]);
  ```

  Expected: `12`

**Hinglish:** Largest two values choose karke (max1-1)*(max2-1) calculate; sorted or scan approach.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
