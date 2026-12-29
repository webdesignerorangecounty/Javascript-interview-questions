# Check If N and Its Double Exist

**Level:** Beginner · **Topics:** Hashing, Arrays

## Task

Return true if indices `i != j` exist such that `arr[i] == 2 * arr[j]`. Implement `checkIfDoubleExist(arr)` and export `{ checkIfDoubleExist }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-if-n-and-its-double-exist.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-if-n-and-its-double-exist starter` from the repository root.
4. Review the [sample solution](../solution/check-if-n-and-its-double-exist.cjs) and compare approaches.

## Solution explained

**English:** Use membership tracking to find two distinct positions whose values are double/half of each other.

## Example

```js
[checkIfDoubleExist([10, 2, 5, 3]), checkIfDoubleExist([3, 1, 7, 11])];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function checkIfDoubleExist(arr) {
  const seen = new Set();
  for (const x of arr) {
    if (seen.has(x * 2) || (x % 2 === 0 && seen.has(x / 2))) return true;
    seen.add(x);
  }
  return false;
}

module.exports = { checkIfDoubleExist };
```

## Fixture contract

- **Standard example case**

  ```js
  return [checkIfDoubleExist([10, 2, 5, 3]), checkIfDoubleExist([3, 1, 7, 11])];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return checkIfDoubleExist([0, 0]);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return checkIfDoubleExist([]);
  ```

  Expected: `false`

**Hinglish:** Current x ke liye prior 2*x ya x/2 check, then current add. Two zeroes special valid pair.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
