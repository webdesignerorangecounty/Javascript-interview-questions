# Koko Eating Bananas (Binary Search Answer)

**Level:** Intermediate · **Topics:** Binary Search

## Task

Find minimum integer eating speed `k` to finish all piles within `h` hours. Implement `minEatingSpeed(piles, h)` and export `{ minEatingSpeed }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
minEatingSpeed([3,6,7,11], 8);
```
Expected output:

```text
4
```

## Start

1. Open [starter code](../starter/koko-eating-bananas-binary-search-answer.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs koko-eating-bananas-binary-search-answer starter` from the repository root.
4. Review the [sample solution](../solution/koko-eating-bananas-binary-search-answer.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return minEatingSpeed([3,6,7,11], 8);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return minEatingSpeed([30,11,23,4,20], 5);
  ```

  Expected: `30`

- **Edge/boundary case**

  ```js
  return minEatingSpeed([30,11,23,4,20], 6);
  ```

  Expected: `23`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
