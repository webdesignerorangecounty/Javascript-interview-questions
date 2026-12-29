# Product of Array Except Self

**Level:** Intermediate · **Topics:** Arrays, Prefix Sum

## Task

Return array where `out[i]` equals product of all other elements without division. Implement `productExceptSelf(nums)` and export `{ productExceptSelf }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/product-of-array-except-self.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs product-of-array-except-self starter` from the repository root.
4. Review the [sample solution](../solution/product-of-array-except-self.cjs) and compare approaches.

## Solution explained

**English:** Write prefix products then multiply by suffix products, avoiding division.

## Example

```js
productExceptSelf([1, 2, 3, 4]);
```

Expected output:

```text
[24,12,8,6]
```

## Full sample solution

```js
function productExceptSelf(nums) {
  const res = new Array(nums.length).fill(1);
  let pre = 1;
  for (let i = 0; i < nums.length; i++) {
    res[i] = pre;
    pre *= nums[i];
  }
  let suf = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    res[i] *= suf;
    suf *= nums[i];
  }
  return res;
}

module.exports = { productExceptSelf };
```

## Fixture contract

- **Standard example case**

  ```js
  return productExceptSelf([1, 2, 3, 4]);
  ```

  Expected: `[24,12,8,6]`

- **Alternate test case**

  ```js
  return productExceptSelf([2, 3]);
  ```

  Expected: `[3,2]`

- **Edge/boundary case**

  ```js
  return productExceptSelf([1, 0, 3]);
  ```

  Expected: `[0,3,0]`

**Hinglish:** Har index par left ka product store aur right se suffix multiply. Zero values ke liye bhi division ki zarurat nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
