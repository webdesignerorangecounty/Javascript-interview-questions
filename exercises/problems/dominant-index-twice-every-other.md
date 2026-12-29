# Dominant Index (>= Twice Every Other)

**Level:** Beginner · **Topics:** Arrays

## Task

Return index of largest integer if it is `>= 2 * every other`, else `-1`. Implement `dominantIndex(nums)` and export `{ dominantIndex }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/dominant-index-twice-every-other.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs dominant-index-twice-every-other starter` from the repository root.
4. Review the [sample solution](../solution/dominant-index-twice-every-other.cjs) and compare approaches.

## Solution explained

**English:** Identify maximum and check whether it is at least twice every other element; return its index or -1.

## Example

```js
[dominantIndex([3, 6, 1, 0]), dominantIndex([1, 2, 3, 4])];
```

Expected output:

```text
[1,-1]
```

## Full sample solution

```js
function dominantIndex(nums) {
  let max = -Infinity,
    idx = -1,
    sec = -Infinity;
  nums.forEach((n, i) => {
    if (n > max) {
      sec = max;
      max = n;
      idx = i;
    } else if (n > sec) sec = n;
  });
  return max >= 2 * sec ? idx : -1;
}

module.exports = { dominantIndex };
```

## Fixture contract

- **Standard example case**

  ```js
  return [dominantIndex([3, 6, 1, 0]), dominantIndex([1, 2, 3, 4])];
  ```

  Expected: `[1,-1]`

- **Alternate test case**

  ```js
  return dominantIndex([1]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return dominantIndex([0, 0, 0, 1]);
  ```

  Expected: `3`

**Hinglish:** Largest value ka index track, other values 2*x se compare. Condition break toh -1, otherwise index.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
