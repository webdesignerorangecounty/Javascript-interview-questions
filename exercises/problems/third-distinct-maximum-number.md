# Third Distinct Maximum Number

**Level:** Beginner · **Topics:** Arrays, Sorting

## Task

Return 3rd distinct max if present, otherwise return overall max. Implement `thirdMax(nums)` and export `{ thirdMax }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[thirdMax([3,2,1]), thirdMax([1,2]), thirdMax([2,2,3,1])];
```
Expected output:

```text
[1,2,1]
```

## Start

1. Open [starter code](../starter/third-distinct-maximum-number.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs third-distinct-maximum-number starter` from the repository root.
4. Review the [sample solution](../solution/third-distinct-maximum-number.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [thirdMax([3,2,1]), thirdMax([1,2]), thirdMax([2,2,3,1])];
  ```

  Expected: `[1,2,1]`

- **Alternate test case**

  ```js
  return thirdMax([5]);
  ```

  Expected: `5`

- **Edge/boundary case**

  ```js
  return thirdMax([1,1,2]);
  ```

  Expected: `2`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
