# Dominant Index (>= Twice Every Other)

**Level:** Beginner · **Topics:** Arrays

## Task

Return index of largest integer if it is `>= 2 * every other`, else `-1`. Implement `dominantIndex(nums)` and export `{ dominantIndex }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[dominantIndex([3,6,1,0]), dominantIndex([1,2,3,4])];
```
Expected output:

```text
[1,-1]
```

## Start

1. Open [starter code](../starter/dominant-index-twice-every-other.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs dominant-index-twice-every-other starter` from the repository root.
4. Review the [sample solution](../solution/dominant-index-twice-every-other.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [dominantIndex([3,6,1,0]), dominantIndex([1,2,3,4])];
  ```

  Expected: `[1,-1]`

- **Alternate test case**

  ```js
  return dominantIndex([1]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return dominantIndex([0,0,0,1]);
  ```

  Expected: `3`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
