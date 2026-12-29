# Koko Eating Bananas (Binary Search Answer)

**Level:** Intermediate · **Topics:** Binary Search

## Task

Find minimum integer eating speed `k` to finish all piles within `h` hours. Implement `minEatingSpeed(piles, h)` and export `{ minEatingSpeed }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/koko-eating-bananas-binary-search-answer.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs koko-eating-bananas-binary-search-answer starter` from the repository root.
4. Review the [sample solution](../solution/koko-eating-bananas-binary-search-answer.cjs) and compare approaches.

## Solution explained

**English:** Binary-search eating speed; calculate total hours with ceiling division at each candidate.

## Example

```js
minEatingSpeed([3, 6, 7, 11], 8);
```

Expected output:

```text
4
```

## Full sample solution

```js
function minEatingSpeed(piles, h) {
  let l = 1,
    r = Math.max(...piles);
  while (l < r) {
    const m = (l + r) >> 1;
    let hrs = 0;
    for (const p of piles) hrs += Math.ceil(p / m);
    if (hrs <= h) r = m;
    else l = m + 1;
  }
  return l;
}

module.exports = { minEatingSpeed };
```

## Fixture contract

- **Standard example case**

  ```js
  return minEatingSpeed([3, 6, 7, 11], 8);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return minEatingSpeed([30, 11, 23, 4, 20], 5);
  ```

  Expected: `30`

- **Edge/boundary case**

  ```js
  return minEatingSpeed([30, 11, 23, 4, 20], 6);
  ```

  Expected: `23`

**Hinglish:** Speed m par har pile ceil(pile/m) hour. Sum <=h feasible, smaller speed search; otherwise speed badhao.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
