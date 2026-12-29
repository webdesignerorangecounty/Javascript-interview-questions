# Distribute Candies Max Variety

**Level:** Beginner · **Topics:** Hashing, Arrays

## Task

Alice eats `n/2` candies. Return max distinct candy types she can eat. Implement `distributeCandies(candyType)` and export `{ distributeCandies }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/distribute-candies-max-variety.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs distribute-candies-max-variety starter` from the repository root.
4. Review the [sample solution](../solution/distribute-candies-max-variety.cjs) and compare approaches.

## Solution explained

**English:** Maximize distinct candy types subject to half-total share, using Set cardinality.

## Example

```js
[distributeCandies([1, 1, 2, 2, 3, 3]), distributeCandies([6, 6, 6, 6])];
```

Expected output:

```text
[3,1]
```

## Full sample solution

```js
function distributeCandies(candyType) {
  return Math.min(new Set(candyType).size, candyType.length / 2);
}

module.exports = { distributeCandies };
```

## Fixture contract

- **Standard example case**

  ```js
  return [distributeCandies([1, 1, 2, 2, 3, 3]), distributeCandies([6, 6, 6, 6])];
  ```

  Expected: `[3,1]`

- **Alternate test case**

  ```js
  return distributeCandies([1, 1, 2, 3]);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return distributeCandies([1, 2]);
  ```

  Expected: `1`

**Hinglish:** Unique candy types count aur maximum n/2 candies allowed; smaller value max variety.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
