# Sum of Unique Elements

**Level:** Beginner · **Topics:** Hashing, Arrays

## Task

Sum integers appearing exactly once in `nums`. Implement `sumOfUnique(nums)` and export `{ sumOfUnique }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/sum-of-unique-elements.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sum-of-unique-elements starter` from the repository root.
4. Review the [sample solution](../solution/sum-of-unique-elements.cjs) and compare approaches.

## Solution explained

**English:** Count frequencies, then sum values occurring exactly once.

## Example

```js
[sumOfUnique([1, 2, 3, 2]), sumOfUnique([1, 1, 1, 1])];
```

Expected output:

```text
[4,0]
```

## Full sample solution

```js
function sumOfUnique(nums) {
  const m = new Map();
  for (const x of nums) m.set(x, (m.get(x) || 0) + 1);
  let s = 0;
  for (const [k, v] of m) if (v === 1) s += k;
  return s;
}

module.exports = { sumOfUnique };
```

## Fixture contract

- **Standard example case**

  ```js
  return [sumOfUnique([1, 2, 3, 2]), sumOfUnique([1, 1, 1, 1])];
  ```

  Expected: `[4,0]`

- **Alternate test case**

  ```js
  return sumOfUnique([1, 2, 3, 4, 5]);
  ```

  Expected: `15`

- **Edge/boundary case**

  ```js
  return sumOfUnique([]);
  ```

  Expected: `0`

**Hinglish:** Frequency Map banao, count===1 wale numbers add; duplicate group total omit.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
