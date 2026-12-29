# Check Strict Mountain Array

**Level:** Beginner · **Topics:** Two Pointers, Arrays

## Task

Return true if array strictly rises then strictly falls with peak not at ends. Implement `validMountainArray(a)` and export `{ validMountainArray }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-strict-mountain-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-strict-mountain-array starter` from the repository root.
4. Review the [sample solution](../solution/check-strict-mountain-array.cjs) and compare approaches.

## Solution explained

**English:** Require a strictly ascending prefix followed by strictly descending suffix with an interior peak.

## Example

```js
[
  validMountainArray([0, 3, 2, 1]),
  validMountainArray([3, 5, 5]),
  validMountainArray([2, 1]),
];
```

Expected output:

```text
[true,false,false]
```

## Full sample solution

```js
function validMountainArray(a) {
  const n = a.length;
  if (n < 3) return false;
  let i = 0;
  while (i + 1 < n && a[i] < a[i + 1]) i++;
  if (i === 0 || i === n - 1) return false;
  while (i + 1 < n && a[i] > a[i + 1]) i++;
  return i === n - 1;
}

module.exports = { validMountainArray };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    validMountainArray([0, 3, 2, 1]),
    validMountainArray([3, 5, 5]),
    validMountainArray([2, 1]),
  ];
  ```

  Expected: `[true,false,false]`

- **Alternate test case**

  ```js
  return validMountainArray([0, 2, 3, 4, 5, 2, 1, 0]);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return validMountainArray([1, 2, 3]);
  ```

  Expected: `false`

**Hinglish:** Pehle increase until peak; peak endpoints valid nahi. Phir strict decrease to end. Plateau fail.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
