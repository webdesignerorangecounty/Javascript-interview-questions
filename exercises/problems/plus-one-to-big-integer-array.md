# Plus One to Big Integer Array

**Level:** Beginner · **Topics:** Arrays, Math

## Task

Increment integer represented as array of decimal digits by 1. Implement `plusOne(digits)` and export `{ plusOne }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
plusOne([1,2,9]);
```
Expected output:

```text
[1,3,0]
```

## Start

1. Open [starter code](../starter/plus-one-to-big-integer-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs plus-one-to-big-integer-array starter` from the repository root.
4. Review the [sample solution](../solution/plus-one-to-big-integer-array.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return plusOne([1,2,9]);
  ```

  Expected: `[1,3,0]`

- **Alternate test case**

  ```js
  return plusOne([9,9]);
  ```

  Expected: `[1,0,0]`

- **Edge/boundary case**

  ```js
  return plusOne([0]);
  ```

  Expected: `[1]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
