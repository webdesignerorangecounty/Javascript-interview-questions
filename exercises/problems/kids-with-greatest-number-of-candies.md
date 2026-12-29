# Kids With Greatest Number of Candies

**Level:** Beginner · **Topics:** Arrays

## Task

For each kid, return whether `candies[i] + extra >= max(candies)`. Implement `kidsWithCandies(candies, extra)` and export `{ kidsWithCandies }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/kids-with-greatest-number-of-candies.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs kids-with-greatest-number-of-candies starter` from the repository root.
4. Review the [sample solution](../solution/kids-with-greatest-number-of-candies.cjs) and compare approaches.

## Solution explained

**English:** Find highest initial candy count and compare every child's candies plus extra against it.

## Example

```js
kidsWithCandies([2, 3, 5, 1, 3], 3);
```

Expected output:

```text
[true,true,true,false,true]
```

## Full sample solution

```js
function kidsWithCandies(candies, extra) {
  const max = Math.max(...candies);
  return candies.map((c) => c + extra >= max);
}

module.exports = { kidsWithCandies };
```

## Fixture contract

- **Standard example case**

  ```js
  return kidsWithCandies([2, 3, 5, 1, 3], 3);
  ```

  Expected: `[true,true,true,false,true]`

- **Alternate test case**

  ```js
  return kidsWithCandies([4, 2, 1, 1, 2], 1);
  ```

  Expected: `[true,false,false,false,false]`

- **Edge/boundary case**

  ```js
  return kidsWithCandies([12, 1, 12], 10);
  ```

  Expected: `[true,false,true]`

**Hinglish:** Original max candies determine, each current+extra >= max par true, otherwise false. Extra hypothetical per child.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
