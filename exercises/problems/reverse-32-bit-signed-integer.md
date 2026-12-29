# Reverse 32-bit Signed Integer

**Level:** Intermediate · **Topics:** Math

## Task

Reverse decimal digits of signed integer `x`, returning `0` on 32-bit overflow. Implement `reverseInt(x)` and export `{ reverseInt }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[reverseInt(123), reverseInt(-120)];
```
Expected output:

```text
[321,-21]
```

## Start

1. Open [starter code](../starter/reverse-32-bit-signed-integer.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs reverse-32-bit-signed-integer starter` from the repository root.
4. Review the [sample solution](../solution/reverse-32-bit-signed-integer.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [reverseInt(123), reverseInt(-120)];
  ```

  Expected: `[321,-21]`

- **Alternate test case**

  ```js
  return reverseInt(1534236469);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return reverseInt(0);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
