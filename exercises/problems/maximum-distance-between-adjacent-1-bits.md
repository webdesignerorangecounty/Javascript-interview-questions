# Maximum Distance Between Adjacent 1 Bits

**Level:** Beginner · **Topics:** Bit Manipulation

## Task

Return longest distance between consecutive 1 bits in binary representation of `n`. Implement `binaryGap(n)` and export `{ binaryGap }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[binaryGap(22), binaryGap(8), binaryGap(5)];
```
Expected output:

```text
[2,0,2]
```

## Start

1. Open [starter code](../starter/maximum-distance-between-adjacent-1-bits.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-distance-between-adjacent-1-bits starter` from the repository root.
4. Review the [sample solution](../solution/maximum-distance-between-adjacent-1-bits.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [binaryGap(22), binaryGap(8), binaryGap(5)];
  ```

  Expected: `[2,0,2]`

- **Alternate test case**

  ```js
  return binaryGap(6);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return binaryGap(1);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
