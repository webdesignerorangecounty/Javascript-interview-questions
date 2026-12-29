# Plus One to Big Integer Array

**Level:** Beginner · **Topics:** Arrays, Math

## Task

Increment integer represented as array of decimal digits by 1. Implement `plusOne(digits)` and export `{ plusOne }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/plus-one-to-big-integer-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs plus-one-to-big-integer-array starter` from the repository root.
4. Review the [sample solution](../solution/plus-one-to-big-integer-array.cjs) and compare approaches.

## Solution explained

**English:** Carry one from the last digit toward the front; prepend one if all digits overflow.

## Example

```js
plusOne([1, 2, 9]);
```

Expected output:

```text
[1,3,0]
```

## Full sample solution

```js
function plusOne(digits) {
  const d = [...digits];
  for (let i = d.length - 1; i >= 0; i--) {
    if (d[i] < 9) {
      d[i]++;
      return d;
    }
    d[i] = 0;
  }
  d.unshift(1);
  return d;
}

module.exports = { plusOne };
```

## Fixture contract

- **Standard example case**

  ```js
  return plusOne([1, 2, 9]);
  ```

  Expected: `[1,3,0]`

- **Alternate test case**

  ```js
  return plusOne([9, 9]);
  ```

  Expected: `[1,0,0]`

- **Edge/boundary case**

  ```js
  return plusOne([0]);
  ```

  Expected: `[1]`

**Hinglish:** Rightmost digit +1. 9 ho toh 0 carry left, all 9s ho toh leading 1 add.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
