# Three Sum Unique Triplets

**Level:** Intermediate · **Topics:** Two Pointers, Sorting

## Task

Find all unique `[a,b,c]` triplets summing to 0. Implement `threeSum(nums)` and export `{ threeSum }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/three-sum-unique-triplets.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs three-sum-unique-triplets starter` from the repository root.
4. Review the [sample solution](../solution/three-sum-unique-triplets.cjs) and compare approaches.

## Solution explained

**English:** Sort, fix one element, and scan remaining pair with two pointers while skipping duplicates.

## Example

```js
threeSum([-1, 0, 1, 2, -1, -4]);
```

Expected output:

```text
[[-1,-1,2],[-1,0,1]]
```

## Full sample solution

```js
function threeSum(nums) {
  const s = [...nums].sort((a, b) => a - b),
    out = [];
  for (let i = 0; i < s.length - 2; i++) {
    if (i > 0 && s[i] === s[i - 1]) continue;
    let l = i + 1,
      r = s.length - 1;
    while (l < r) {
      const sum = s[i] + s[l] + s[r];
      if (sum === 0) {
        out.push([s[i], s[l], s[r]]);
        while (l < r && s[l] === s[l + 1]) l++;
        while (l < r && s[r] === s[r - 1]) r--;
        l++;
        r--;
      } else if (sum < 0) l++;
      else r--;
    }
  }
  return out;
}

module.exports = { threeSum };
```

## Fixture contract

- **Standard example case**

  ```js
  return threeSum([-1, 0, 1, 2, -1, -4]);
  ```

  Expected: `[[-1,-1,2],[-1,0,1]]`

- **Alternate test case**

  ```js
  return threeSum([0, 1, 1]);
  ```

  Expected: `[]`

- **Edge/boundary case**

  ```js
  return threeSum([0, 0, 0]);
  ```

  Expected: `[[0,0,0]]`

**Hinglish:** Ek number fix, left/right se zero sum search. Sorted duplicate values skip karo taaki unique triplets milen.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
