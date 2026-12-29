# All Permutations of Distinct Array

**Level:** Intermediate · **Topics:** Backtracking, Recursion

## Task

Generate all possible permutations of an array of distinct numbers. Implement `permute(nums)` and export `{ permute }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/all-permutations-of-distinct-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs all-permutations-of-distinct-array starter` from the repository root.
4. Review the [sample solution](../solution/all-permutations-of-distinct-array.cjs) and compare approaches.

## Solution explained

**English:** Backtrack over unused indices, snapshotting complete arrangements and undoing choices.

## Example

```js
permute([1, 2]);
```

Expected output:

```text
[[1,2],[2,1]]
```

## Full sample solution

```js
function permute(nums) {
  const out = [];
  function dfs(cur, used) {
    if (cur.length === nums.length) return out.push([...cur]);
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      cur.push(nums[i]);
      dfs(cur, used);
      cur.pop();
      used[i] = false;
    }
  }
  dfs([], []);
  return out;
}

module.exports = { permute };
```

## Fixture contract

- **Standard example case**

  ```js
  return permute([1, 2]);
  ```

  Expected: `[[1,2],[2,1]]`

- **Alternate test case**

  ```js
  return permute([1, 2, 3]).length;
  ```

  Expected: `6`

- **Edge/boundary case**

  ```js
  return permute([]);
  ```

  Expected: `[[]]`

**Hinglish:** Har recursion level unused index choose, push, recurse, pop, mark unused. Full length par permutation copy.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
