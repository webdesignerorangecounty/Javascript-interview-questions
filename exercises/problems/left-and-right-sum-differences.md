# Left and Right Sum Differences

**Level:** Beginner · **Topics:** Prefix Sum, Arrays

## Task

For each index `i`, compute `|leftSum[i] - rightSum[i]|`. Implement `leftRightDifference(nums)` and export `{ leftRightDifference }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/left-and-right-sum-differences.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs left-and-right-sum-differences starter` from the repository root.
4. Review the [sample solution](../solution/left-and-right-sum-differences.cjs) and compare approaches.

## Solution explained

**English:** Maintain prefix total and derive suffix total, storing absolute left/right sum difference per index.

## Example

```js
leftRightDifference([10, 4, 8, 3]);
```

Expected output:

```text
[15,1,11,22]
```

## Full sample solution

```js
function leftRightDifference(nums) {
  const tot = nums.reduce((a, b) => a + b, 0);
  let l = 0;
  return nums.map((x) => {
    const r = tot - l - x;
    const d = Math.abs(l - r);
    l += x;
    return d;
  });
}

module.exports = { leftRightDifference };
```

## Fixture contract

- **Standard example case**

  ```js
  return leftRightDifference([10, 4, 8, 3]);
  ```

  Expected: `[15,1,11,22]`

- **Alternate test case**

  ```js
  return leftRightDifference([1]);
  ```

  Expected: `[0]`

- **Edge/boundary case**

  ```js
  return leftRightDifference([1, 2]);
  ```

  Expected: `[2,1]`

**Hinglish:** Total sum available; right=total-left-current. abs(left-right) output aur left update.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
