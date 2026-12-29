# Majority Element (> n/2 Times)

**Level:** Beginner · **Topics:** Arrays, Greedy

## Task

Find the majority element appearing more than floor(n/2) times using Boyer-Moore. Implement `majorityElement(nums)` and export `{ majorityElement }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
majorityElement([3,2,3]);
```
Expected output:

```text
3
```

## Start

1. Open [starter code](../starter/majority-element-n-2-times.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs majority-element-n-2-times starter` from the repository root.
4. Review the [sample solution](../solution/majority-element-n-2-times.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return majorityElement([3,2,3]);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return majorityElement([2,2,1,1,1,2,2]);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return majorityElement([9]);
  ```

  Expected: `9`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
