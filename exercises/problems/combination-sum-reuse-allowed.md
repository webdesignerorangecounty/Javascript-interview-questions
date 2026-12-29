# Combination Sum (Reuse Allowed)

**Level:** Intermediate · **Topics:** Backtracking, Arrays

## Task

Find unique combinations summing to `target` where numbers can be reused. Implement `combinationSum(cands, target)` and export `{ combinationSum }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/combination-sum-reuse-allowed.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs combination-sum-reuse-allowed starter` from the repository root.
4. Review the [sample solution](../solution/combination-sum-reuse-allowed.cjs) and compare approaches.

## Solution explained

**English:** Backtrack from the current candidate index, allowing reuse while remaining target stays nonnegative.

## Example

```js
combinationSum([2, 3, 6, 7], 7);
```

Expected output:

```text
[[2,2,3],[7]]
```

## Full sample solution

```js
function combinationSum(cands, target) {
  const out = [];
  function dfs(idx, rem, cur) {
    if (rem === 0) return out.push([...cur]);
    if (rem < 0) return;
    for (let i = idx; i < cands.length; i++) {
      cur.push(cands[i]);
      dfs(i, rem - cands[i], cur);
      cur.pop();
    }
  }
  dfs(0, target, []);
  return out;
}

module.exports = { combinationSum };
```

## Fixture contract

- **Standard example case**

  ```js
  return combinationSum([2, 3, 6, 7], 7);
  ```

  Expected: `[[2,2,3],[7]]`

- **Alternate test case**

  ```js
  return combinationSum([2], 1);
  ```

  Expected: `[]`

- **Edge/boundary case**

  ```js
  return combinationSum([2, 3], 6);
  ```

  Expected: `[[2,2,2],[3,3]]`

**Hinglish:** Current candidate subtract karke same index reuse possible. Remaining zero par combination save, negative par stop.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
