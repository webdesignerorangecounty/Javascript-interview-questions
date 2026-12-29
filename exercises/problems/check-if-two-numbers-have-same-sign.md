# Check If Two Numbers Have Same Sign

**Level:** Beginner · **Topics:** Bit Manipulation

## Task

Return true if non-zero integers `a` and `b` share the same sign using bitwise XOR. Implement `sameSign(a, b)` and export `{ sameSign }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-if-two-numbers-have-same-sign.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-if-two-numbers-have-same-sign starter` from the repository root.
4. Review the [sample solution](../solution/check-if-two-numbers-have-same-sign.cjs) and compare approaches.

## Solution explained

**English:** Use signed 32-bit XOR sign bit under the exercise's integer domain.

## Example

```js
[sameSign(5, 10), sameSign(-3, -9), sameSign(-3, 9)];
```

Expected output:

```text
[true,true,false]
```

## Full sample solution

```js
function sameSign(a, b) {
  return (a ^ b) >= 0;
}

module.exports = { sameSign };
```

## Fixture contract

- **Standard example case**

  ```js
  return [sameSign(5, 10), sameSign(-3, -9), sameSign(-3, 9)];
  ```

  Expected: `[true,true,false]`

- **Alternate test case**

  ```js
  return sameSign(1, 1);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return sameSign(-1, 1);
  ```

  Expected: `false`

**Hinglish:** a XOR b nonnegative means sign bits same. Ye 32-bit signed convention hai, arbitrary large Numbers/fraction sign test nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
