# XOR Operation in Arithmetic Array

**Level:** Beginner · **Topics:** Bit Manipulation

## Task

Compute XOR of `start + 2*i` for `0 <= i < n`. Implement `xorOperation(n, start)` and export `{ xorOperation }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[xorOperation(5,0), xorOperation(4,3)];
```
Expected output:

```text
[8,8]
```

## Start

1. Open [starter code](../starter/xor-operation-in-arithmetic-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs xor-operation-in-arithmetic-array starter` from the repository root.
4. Review the [sample solution](../solution/xor-operation-in-arithmetic-array.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [xorOperation(5,0), xorOperation(4,3)];
  ```

  Expected: `[8,8]`

- **Alternate test case**

  ```js
  return xorOperation(1, 7);
  ```

  Expected: `7`

- **Edge/boundary case**

  ```js
  return xorOperation(10, 5);
  ```

  Expected: `2`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
