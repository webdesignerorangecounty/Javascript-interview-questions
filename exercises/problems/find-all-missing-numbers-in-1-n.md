# Find All Missing Numbers in 1..N

**Level:** Beginner · **Topics:** Arrays, Hashing

## Task

Return all integers in `[1..n]` absent from array. Implement `findDisappearedNumbers(nums)` and export `{ findDisappearedNumbers }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-all-missing-numbers-in-1-n.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-all-missing-numbers-in-1-n starter` from the repository root.
4. Review the [sample solution](../solution/find-all-missing-numbers-in-1-n.cjs) and compare approaches.

## Solution explained

**English:** Identify expected numbers in 1..n not present in input using membership or marked positions.

## Example

```js
findDisappearedNumbers([4, 3, 2, 7, 8, 2, 3, 1]);
```

Expected output:

```text
[5,6]
```

## Full sample solution

```js
function findDisappearedNumbers(nums) {
  const set = new Set(nums),
    out = [];
  for (let i = 1; i <= nums.length; i++) if (!set.has(i)) out.push(i);
  return out;
}

module.exports = { findDisappearedNumbers };
```

## Fixture contract

- **Standard example case**

  ```js
  return findDisappearedNumbers([4, 3, 2, 7, 8, 2, 3, 1]);
  ```

  Expected: `[5,6]`

- **Alternate test case**

  ```js
  return findDisappearedNumbers([1, 1]);
  ```

  Expected: `[2]`

- **Edge/boundary case**

  ```js
  return findDisappearedNumbers([1, 2]);
  ```

  Expected: `[]`

**Hinglish:** Input presence track karo; 1 se n tak absent values output list. Duplicate visits missing count alter nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
