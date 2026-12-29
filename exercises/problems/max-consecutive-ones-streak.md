# Max Consecutive Ones Streak

**Level:** Beginner · **Topics:** Arrays

## Task

Return longest contiguous run of `1`s in binary array. Implement `findMaxConsecutiveOnes(nums)` and export `{ findMaxConsecutiveOnes }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
findMaxConsecutiveOnes([1,1,0,1,1,1]);
```
Expected output:

```text
3
```

## Start

1. Open [starter code](../starter/max-consecutive-ones-streak.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs max-consecutive-ones-streak starter` from the repository root.
4. Review the [sample solution](../solution/max-consecutive-ones-streak.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return findMaxConsecutiveOnes([1,1,0,1,1,1]);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return findMaxConsecutiveOnes([0,0]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return findMaxConsecutiveOnes([1]);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
