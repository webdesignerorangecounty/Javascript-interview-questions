# Min Flips for Alternating Binary String

**Level:** Beginner · **Topics:** Strings

## Task

Find min flips to make `0`/`1` string alternate (`0101...` or `1010...`). Implement `minOperationsAlt(s)` and export `{ minOperationsAlt }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[minOperationsAlt('0100'), minOperationsAlt('10'), minOperationsAlt('1111')];
```
Expected output:

```text
[1,0,2]
```

## Start

1. Open [starter code](../starter/min-flips-for-alternating-binary-string.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs min-flips-for-alternating-binary-string starter` from the repository root.
4. Review the [sample solution](../solution/min-flips-for-alternating-binary-string.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [minOperationsAlt('0100'), minOperationsAlt('10'), minOperationsAlt('1111')];
  ```

  Expected: `[1,0,2]`

- **Alternate test case**

  ```js
  return minOperationsAlt('0');
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return minOperationsAlt('00');
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
