# Can Form Arithmetic Progression

**Level:** Beginner · **Topics:** Sorting, Arrays

## Task

Return true if array can be rearranged into constant-difference arithmetic sequence. Implement `canMakeAP(arr)` and export `{ canMakeAP }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[canMakeAP([3,5,1]), canMakeAP([1,2,4])];
```
Expected output:

```text
[true,false]
```

## Start

1. Open [starter code](../starter/can-form-arithmetic-progression.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs can-form-arithmetic-progression starter` from the repository root.
4. Review the [sample solution](../solution/can-form-arithmetic-progression.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [canMakeAP([3,5,1]), canMakeAP([1,2,4])];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return canMakeAP([1,1,1]);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return canMakeAP([5,10]);
  ```

  Expected: `true`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
