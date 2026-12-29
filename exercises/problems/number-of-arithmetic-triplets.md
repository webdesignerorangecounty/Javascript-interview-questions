# Number of Arithmetic Triplets

**Level:** Beginner · **Topics:** Hashing, Arrays

## Task

Count triplets in strictly increasing array with constant `diff`. Implement `arithmeticTriplets(nums, diff)` and export `{ arithmeticTriplets }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/number-of-arithmetic-triplets.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs number-of-arithmetic-triplets starter` from the repository root.
4. Review the [sample solution](../solution/number-of-arithmetic-triplets.cjs) and compare approaches.

## Solution explained

**English:** Find distinct increasing sequence values x, x+diff, x+2*diff using membership checks.

## Example

```js
arithmeticTriplets([0, 1, 4, 6, 7, 10], 3);
```

Expected output:

```text
2
```

## Full sample solution

```js
function arithmeticTriplets(nums, diff) {
  const s = new Set(nums);
  return nums.filter((x) => s.has(x + diff) && s.has(x + 2 * diff)).length;
}

module.exports = { arithmeticTriplets };
```

## Fixture contract

- **Standard example case**

  ```js
  return arithmeticTriplets([0, 1, 4, 6, 7, 10], 3);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return arithmeticTriplets([4, 5, 6, 7, 8, 9], 2);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return arithmeticTriplets([1, 2], 1);
  ```

  Expected: `0`

**Hinglish:** Set mein x plus diff aur double diff present ho toh valid arithmetic triplet count.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
